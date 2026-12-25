import { Inject, Injectable, OnModuleInit } from '@nestjs/common';

import { EventBus } from '../../../../infrastructure/events/event-bus';

import type { IdempotencyStore } from '../../../../foundation/events';
import type { CommandHandler } from '../../../../foundation/kernel/application/command-handler';

import { IDENTITY_TOKENS } from '../../../identity/application/identity.tokens';
import { NOTIFICATION_TOKENS } from '../notification.tokens';

import type { IdentityRepository } from '../../../identity/domain/repositories/identity.repository';
import type { RoleRepository } from '../../../identity/domain/repositories/role.repository';

import { RoleCode } from '../../../identity/domain/value-objects/role-code.vo';
import { IdentityRoleRolePublicId } from '../../../identity/domain/value-objects/identity-role-role-public-id.vo';

import { JourneyCancelledEvent } from '../../../journey/domain/events';

import { CreateNotificationCommand } from '../commands/create-notification.command';

import type { NotificationAggregate } from '../../domain/aggregates/notification.aggregate';

import type { NotificationPreferenceRepository } from '../../domain/repositories/notification-preference.repository';

import { NotificationMemberPublicId } from '../../domain/value-objects/notification-member-public-id.vo';
import { NotificationType } from '../../domain/value-objects/notification-type.vo';
import { NotificationPriority } from '../../domain/value-objects/notification-priority.vo';
import { NotificationTitle } from '../../domain/value-objects/notification-title.vo';
import { NotificationBody } from '../../domain/value-objects/notification-body.vo';
import { NotificationReferenceType } from '../../domain/value-objects/notification-reference-type.vo';
import { NotificationReferencePublicId } from '../../domain/value-objects/notification-reference-public-id.vo';
import { NotificationEventType } from '../../domain/value-objects/notification-event-type.vo';
import { NotificationEventPublicId } from '../../domain/value-objects/notification-event-public-id.vo';

// =============================================================================
// Constants
// =============================================================================

const CONSUMER_NAME = 'JourneyCancelledAdminSubscriber';

const CLAIM_LEASE_DURATION_MS = 120_000;

const NOTIFICATION_KEY_PREFIX = 'JOURNEY_CANCELLED_ADMIN';

// =============================================================================
// Notification Content
// =============================================================================

const NOTIFICATION_TITLE = 'Journey Cancelled';

const NOTIFICATION_BODY = (
  journeyPublicId: string,
  providerPublicId: string,
  reason?: string,
): string => {
  const normalizedReason = reason?.trim();

  const baseMessage =
    `Journey ${journeyPublicId} has been cancelled. ` +
    `Provider reference: ${providerPublicId}.`;

  return normalizedReason
    ? `${baseMessage} Reason: ${normalizedReason}`
    : baseMessage;
};

// =============================================================================
// Subscriber
// =============================================================================

@Injectable()
export class JourneyCancelledAdminSubscriber implements OnModuleInit {
  public constructor(
    private readonly eventBus: EventBus,

    @Inject(IDENTITY_TOKENS.REPOSITORIES.IDENTITY)
    private readonly identityRepository: IdentityRepository,

    @Inject(IDENTITY_TOKENS.REPOSITORIES.ROLE)
    private readonly roleRepository: RoleRepository,

    @Inject(NOTIFICATION_TOKENS.COMMAND_HANDLERS.CREATE_NOTIFICATION)
    private readonly createNotificationHandler: CommandHandler<
      CreateNotificationCommand,
      NotificationAggregate
    >,

    @Inject(NOTIFICATION_TOKENS.REPOSITORIES.NOTIFICATION_PREFERENCE)
    private readonly notificationPreferenceRepository: NotificationPreferenceRepository,

    @Inject('IdempotencyStore')
    private readonly idempotencyStore: IdempotencyStore,
  ) {}

  // ===========================================================================
  // Register Subscriber
  // ===========================================================================

  public onModuleInit(): void {
    this.eventBus.subscribe<JourneyCancelledEvent>(
      'JourneyCancelled',
      async (event) => this.handle(event),
    );
  }

  // ===========================================================================
  // Handle Event
  // ===========================================================================

  private async handle(event: JourneyCancelledEvent): Promise<void> {
    const eventId = event.metadata.eventId;

    // -------------------------------------------------------------------------
    // 1. Check event idempotency
    // -------------------------------------------------------------------------

    if (await this.idempotencyStore.exists(CONSUMER_NAME, eventId)) {
      return;
    }

    // -------------------------------------------------------------------------
    // 2. Acquire exclusive processing claim
    // -------------------------------------------------------------------------

    const claimToken = await this.idempotencyStore.acquireClaim(
      CONSUMER_NAME,
      eventId,
      CLAIM_LEASE_DURATION_MS,
    );

    if (claimToken === null) {
      const alreadyProcessed = await this.idempotencyStore.exists(
        CONSUMER_NAME,
        eventId,
      );

      if (alreadyProcessed) {
        return;
      }

      throw new Error(
        `Event "${eventId}" is currently being processed by another worker.`,
      );
    }

    // -------------------------------------------------------------------------
    // 3. Resolve active administrative recipients
    // -------------------------------------------------------------------------

    const roleCodes = [
      RoleCode.create('ADMIN'),
      RoleCode.create('SUPER_ADMIN'),
    ];

    const adminPublicIds = new Set<string>();

    for (const roleCode of roleCodes) {
      const role = await this.roleRepository.findByCode(roleCode);

      if (role === null || !role.isActive) {
        continue;
      }

      const rolePublicId = new IdentityRoleRolePublicId(role.publicId.value);

      const identities =
        await this.identityRepository.findByActiveRole(rolePublicId);

      for (const identity of identities) {
        if (identity.isActive()) {
          adminPublicIds.add(identity.publicId.value);
        }
      }
    }

    // -------------------------------------------------------------------------
    // 4. Create notification for each eligible administrator
    // -------------------------------------------------------------------------

    for (const adminPublicId of adminPublicIds) {
      const recipientPublicId =
        NotificationMemberPublicId.create(adminPublicId);

      // -----------------------------------------------------------------------
      // 4.1 Evaluate administrator notification preference
      // -----------------------------------------------------------------------

      const preference =
        await this.notificationPreferenceRepository.findByMemberPublicId(
          recipientPublicId,
        );

      if (preference !== null && !preference.isJourneyEnabled()) {
        continue;
      }

      // -----------------------------------------------------------------------
      // 4.2 Build recipient-specific notification idempotency key
      // -----------------------------------------------------------------------

      const notificationKey =
        `${NOTIFICATION_KEY_PREFIX}:` +
        `${event.publicId}:` +
        `${adminPublicId}`;

      // -----------------------------------------------------------------------
      // 4.3 Create notification
      // -----------------------------------------------------------------------

      await this.createNotificationHandler.execute(
        new CreateNotificationCommand(
          recipientPublicId,

          NotificationType.create('JOURNEY'),

          NotificationPriority.normal(),

          NotificationTitle.create(NOTIFICATION_TITLE),

          NotificationBody.create(
            NOTIFICATION_BODY(
              event.publicId,
              event.providerPublicId,
              event.reason,
            ),
          ),

          NotificationReferenceType.create('JOURNEY'),

          NotificationReferencePublicId.create(event.publicId),

          NotificationEventType.create('JourneyCancelled'),

          NotificationEventPublicId.create(eventId),

          event.metadata.correlationId ?? eventId,

          event.metadata.eventTimestamp,

          event.metadata.causationId,

          notificationKey,
        ),
      );
    }

    // -------------------------------------------------------------------------
    // 5. Mark event processed
    // -------------------------------------------------------------------------

    await this.idempotencyStore.markProcessed(
      CONSUMER_NAME,
      eventId,
      claimToken,
    );
  }
}

// =============================================================================
// Default Export
// =============================================================================

export default JourneyCancelledAdminSubscriber;
