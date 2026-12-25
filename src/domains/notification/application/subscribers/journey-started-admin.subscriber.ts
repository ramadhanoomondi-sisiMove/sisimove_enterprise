import { Inject, Injectable, OnModuleInit } from '@nestjs/common';

import { EventBus } from '../../../../infrastructure/events/event-bus';

import type { IdempotencyStore } from '../../../../foundation/events';
import type { CommandHandler } from '../../../../foundation/kernel/application/command-handler';

import { NOTIFICATION_TOKENS } from '../notification.tokens';

import { IDENTITY_TOKENS } from '../../../identity/application/identity.tokens';

import { JourneyStartedEvent } from '../../../journey/domain/events';

import type { IdentityRepository } from '../../../identity/domain/repositories/identity.repository';
import type { RoleRepository } from '../../../identity/domain/repositories/role.repository';

import { RoleCode } from '../../../identity/domain/value-objects/role-code.vo';

import { IdentityRoleRolePublicId } from '../../../identity/domain/value-objects/identity-role-role-public-id.vo';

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

const CONSUMER_NAME = 'JourneyStartedAdminSubscriber';

const CLAIM_LEASE_DURATION_MS = 120_000;

const NOTIFICATION_KEY_PREFIX = 'JOURNEY_STARTED_ADMIN';

// =============================================================================
// Notification Content
// =============================================================================

const NOTIFICATION_TITLE = 'Journey Started';

const NOTIFICATION_BODY = (
  journeyPublicId: string,
  providerPublicId: string,
): string =>
  `Journey ${journeyPublicId} has started. Provider reference: ${providerPublicId}.`;

// =============================================================================
// Subscriber
// =============================================================================

@Injectable()
export class JourneyStartedAdminSubscriber implements OnModuleInit {
  // ===========================================================================
  // Constructor
  // ===========================================================================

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
    this.eventBus.subscribe<JourneyStartedEvent>(
      'JourneyStarted',
      async (event) => this.handle(event),
    );
  }

  // ===========================================================================
  // Handle Event
  // ===========================================================================

  private async handle(event: JourneyStartedEvent): Promise<void> {
    const eventId = event.metadata.eventId;

    // -------------------------------------------------------------------------
    // 1. Check whether the event has already been processed
    // -------------------------------------------------------------------------

    if (await this.idempotencyStore.exists(CONSUMER_NAME, eventId)) {
      return;
    }

    // -------------------------------------------------------------------------
    // 2. Acquire an exclusive processing claim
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
    // 3. Resolve administrative roles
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
    // 4. Create notification for each active administrator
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
        `${event.publicId.toString()}:` +
        `${adminPublicId}`;

      // -----------------------------------------------------------------------
      // 4.3 Create notification through the application command handler
      // -----------------------------------------------------------------------

      await this.createNotificationHandler.execute(
        new CreateNotificationCommand(
          recipientPublicId,

          NotificationType.create('JOURNEY'),

          NotificationPriority.normal(),

          NotificationTitle.create(NOTIFICATION_TITLE),

          NotificationBody.create(
            NOTIFICATION_BODY(
              event.publicId.toString(),
              event.providerPublicId.toString(),
            ),
          ),

          NotificationReferenceType.create('JOURNEY'),

          NotificationReferencePublicId.create(event.publicId.toString()),

          NotificationEventType.create('JourneyStarted'),

          NotificationEventPublicId.create(eventId),

          // Correlation metadata.
          event.metadata.correlationId ?? eventId,

          // Notification creation timestamp.
          event.metadata.eventTimestamp,

          // Causation metadata.
          event.metadata.causationId,

          // Application-level idempotency key.
          notificationKey,
        ),
      );
    }

    // -------------------------------------------------------------------------
    // 5. Mark event processed after successful notification creation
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

export default JourneyStartedAdminSubscriber;
