// -----------------------------------------------------------------------------
// Notification — Verification Request Submitted Admin Subscriber
// -----------------------------------------------------------------------------
//
// Application event subscriber responsible for notifying eligible
// administrators when a Verification Request has been submitted.
//
// Responsibilities:
//
// - subscribe to VerificationRequestSubmitted;
// - enforce event-processing idempotency;
// - resolve active administrative recipients;
// - evaluate recipient notification preferences;
// - create one Notification aggregate per eligible administrator;
// - invoke the CreateNotification command handler.
//
// This subscriber does NOT:
//
// - create NotificationEntity directly;
// - access Prisma;
// - persist Notification aggregates directly;
// - create NotificationDeliveryEntity;
// - send notifications through external providers.
//
// -----------------------------------------------------------------------------

import { Inject, Injectable, OnModuleInit } from '@nestjs/common';

import { EventBus } from '../../../../infrastructure/events/event-bus';

import type { IdempotencyStore } from '../../../../foundation/events';

import { IDENTITY_TOKENS } from '../../../identity/application/identity.tokens';
import { NOTIFICATION_TOKENS } from '../notification.tokens';

import type { IdentityRepository } from '../../../identity/domain/repositories/identity.repository';
import type { RoleRepository } from '../../../identity/domain/repositories/role.repository';

import { RoleCode } from '../../../identity/domain/value-objects/role-code.vo';
import { IdentityRoleRolePublicId } from '../../../identity/domain/value-objects/identity-role-role-public-id.vo';

import type { CommandHandler } from '../../../../foundation/kernel/application/command-handler';

import { VerificationRequestSubmittedEvent } from '../../../identity/domain/events';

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

const CONSUMER_NAME = 'VerificationRequestSubmittedAdminSubscriber';

const CLAIM_LEASE_DURATION_MS = 120_000;

const NOTIFICATION_KEY_PREFIX = 'VERIFICATION_SUBMITTED_ADMIN';

// =============================================================================
// Notification Content
// =============================================================================

const NOTIFICATION_TITLE = 'New Verification Request';

const NOTIFICATION_BODY = (
  requestPublicId: string,
  identityPublicId: string,
  requestType: string,
): string =>
  `A new ${requestType.toLowerCase().replace(/_/g, ' ')} verification request has been submitted and is awaiting review. Request reference: ${requestPublicId}. Identity reference: ${identityPublicId}.`;

// =============================================================================
// Subscriber
// =============================================================================

@Injectable()
export class VerificationRequestSubmittedAdminSubscriber implements OnModuleInit {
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
    this.eventBus.subscribe<VerificationRequestSubmittedEvent>(
      'VerificationRequestSubmitted',
      async (event) => this.handle(event),
    );
  }

  // ===========================================================================
  // Handle Event
  // ===========================================================================

  private async handle(
    event: VerificationRequestSubmittedEvent,
  ): Promise<void> {
    const eventId = event.metadata.eventId;

    // -------------------------------------------------------------------------
    // 1. Prevent processing an event that has already completed.
    // -------------------------------------------------------------------------

    if (await this.idempotencyStore.exists(CONSUMER_NAME, eventId)) {
      return;
    }

    // -------------------------------------------------------------------------
    // 2. Acquire an exclusive processing claim.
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
    // 3. Resolve active administrative recipients.
    // -------------------------------------------------------------------------

    const recipientPublicIds = await this.resolveAdministrativeRecipients();

    // -------------------------------------------------------------------------
    // 4. Create one notification per eligible administrator.
    // -------------------------------------------------------------------------

    for (const identityPublicId of recipientPublicIds) {
      const recipientPublicId =
        NotificationMemberPublicId.create(identityPublicId);

      // -----------------------------------------------------------------------
      // Evaluate recipient notification preference.
      //
      // Missing preferences retain the default enabled behaviour.
      // -----------------------------------------------------------------------

      const preference =
        await this.notificationPreferenceRepository.findByMemberPublicId(
          recipientPublicId,
        );

      if (preference !== null && !preference.isVerificationEnabled()) {
        continue;
      }

      // -----------------------------------------------------------------------
      // Build recipient-specific notification idempotency key.
      // -----------------------------------------------------------------------

      const notificationKey =
        `${NOTIFICATION_KEY_PREFIX}:` +
        `${event.publicId.toString()}:` +
        `${identityPublicId}`;

      // -----------------------------------------------------------------------
      // Create notification through the application command handler.
      // -----------------------------------------------------------------------

      await this.createNotificationHandler.execute(
        new CreateNotificationCommand(
          recipientPublicId,

          NotificationType.create('VERIFICATION'),

          NotificationPriority.normal(),

          NotificationTitle.create(NOTIFICATION_TITLE),

          NotificationBody.create(
            NOTIFICATION_BODY(
              event.publicId.toString(),
              event.identityPublicId.toString(),
              event.type.toString(),
            ),
          ),

          NotificationReferenceType.create('VERIFICATION_REQUEST'),

          NotificationReferencePublicId.create(event.publicId.toString()),

          NotificationEventType.create('VerificationRequestSubmitted'),

          NotificationEventPublicId.create(eventId),

          // Correlation metadata.
          event.metadata.correlationId ?? eventId,

          // Notification creation timestamp.
          event.metadata.eventTimestamp,

          // Causation metadata.
          event.metadata.causationId,

          // Recipient-specific application idempotency key.
          notificationKey,
        ),
      );
    }

    // -------------------------------------------------------------------------
    // 5. Mark the event processed after all eligible recipients are handled.
    // -------------------------------------------------------------------------

    await this.idempotencyStore.markProcessed(
      CONSUMER_NAME,
      eventId,
      claimToken,
    );
  }

  // ===========================================================================
  // Resolve Administrative Recipients
  // ===========================================================================

  private async resolveAdministrativeRecipients(): Promise<string[]> {
    const roleCodes = [
      RoleCode.create('ADMIN'),
      RoleCode.create('SUPER_ADMIN'),
    ];

    // A Set prevents duplicate recipients when an Identity has multiple
    // administrative roles.

    const recipients = new Set<string>();

    for (const roleCode of roleCodes) {
      // -----------------------------------------------------------------------
      // Resolve role.
      // -----------------------------------------------------------------------

      const role = await this.roleRepository.findByCode(roleCode);

      // Ignore missing or inactive administrative roles.
      if (role === null || !role.isActive) {
        continue;
      }

      // -----------------------------------------------------------------------
      // Resolve identities with active assignments to this role.
      // -----------------------------------------------------------------------

      const rolePublicId = new IdentityRoleRolePublicId(role.publicId.value);

      const identities =
        await this.identityRepository.findByActiveRole(rolePublicId);

      // -----------------------------------------------------------------------
      // Include only active identities.
      // -----------------------------------------------------------------------

      for (const identity of identities) {
        if (!identity.isActive()) {
          continue;
        }

        recipients.add(identity.publicId.value);
      }
    }

    return [...recipients];
  }
}

// =============================================================================
// Default Export
// =============================================================================

export default VerificationRequestSubmittedAdminSubscriber;
