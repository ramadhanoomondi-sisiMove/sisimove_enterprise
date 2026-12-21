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

import { CreateNotificationCommand } from '../commands/create-notification.command';

import type { NotificationAggregate } from '../../domain/aggregates/notification.aggregate';
import type { NotificationPreferenceRepository } from '../../domain/repositories/notification-preference.repository';

import { NotificationMemberPublicId } from '../../domain/value-objects/notification-member-public-id.vo';
import { NotificationType } from '../../domain/value-objects/notification-type.vo';
import { NotificationPriority } from '../../domain/value-objects/notification-priority.vo';
import { NotificationTitle } from '../../domain/value-objects/notification-title.vo';
import { NotificationBody } from '../../domain/value-objects/notification-body.vo';

import { AuthenticationActivatedEvent } from '../../../auth/domain/events';

// =============================================================================
// Constants
// =============================================================================

const CONSUMER_NAME = 'NewUserRegisteredAdminSubscriber';

const CLAIM_LEASE_DURATION_MS = 120_000;

const REGISTRATION_NOTIFICATION_KEY_PREFIX = 'NEW_USER_REGISTERED';

// =============================================================================
// Notification Content
// =============================================================================

const NOTIFICATION_TITLE = 'New SisiMove Registration';

const NOTIFICATION_BODY = (registeredIdentityPublicId: string): string =>
  `A new user has successfully registered on SisiMove. Identity reference: ${registeredIdentityPublicId}.`;

// =============================================================================
// Subscriber
// =============================================================================

@Injectable()
export class NewUserRegisteredAdminSubscriber implements OnModuleInit {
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
    this.eventBus.subscribe<AuthenticationActivatedEvent>(
      'AuthenticationActivated',
      async (event) => this.handle(event),
    );
  }

  // ===========================================================================
  // Handle Event
  // ===========================================================================

  private async handle(event: AuthenticationActivatedEvent): Promise<void> {
    const eventId = event.metadata.eventId;

    // -------------------------------------------------------------------------
    // Prevent processing an event that has already completed.
    // -------------------------------------------------------------------------

    if (await this.idempotencyStore.exists(CONSUMER_NAME, eventId)) {
      return;
    }

    // -------------------------------------------------------------------------
    // Acquire an exclusive processing claim.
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
    // Resolve active administrative recipients.
    // -------------------------------------------------------------------------

    const recipientPublicIds = await this.resolveAdministrativeRecipients();

    // -------------------------------------------------------------------------
    // Create one notification per eligible administrator.
    // -------------------------------------------------------------------------

    for (const identityPublicId of recipientPublicIds) {
      const recipientPublicId =
        NotificationMemberPublicId.create(identityPublicId);

      // Missing preferences retain the default SYSTEM-enabled behaviour.
      const preference =
        await this.notificationPreferenceRepository.findByMemberPublicId(
          recipientPublicId,
        );

      if (preference !== null && !preference.isSystemEnabled()) {
        continue;
      }

      // Each administrator receives an independently idempotent notification.
      const idempotencyKey =
        `${REGISTRATION_NOTIFICATION_KEY_PREFIX}:` +
        `${event.identityPublicId}:${identityPublicId}`;

      await this.createNotificationHandler.execute(
        new CreateNotificationCommand(
          recipientPublicId,
          NotificationType.create('SYSTEM'),
          NotificationPriority.normal(),
          NotificationTitle.create(NOTIFICATION_TITLE),
          NotificationBody.create(NOTIFICATION_BODY(event.identityPublicId)),
          undefined,
          undefined,
          undefined,
          undefined,
          event.metadata.correlationId ?? eventId,
          event.metadata.eventTimestamp,
          eventId,
          idempotencyKey,
        ),
      );
    }

    // -------------------------------------------------------------------------
    // Mark the event processed only after every eligible recipient is handled.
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

    // A Set prevents an identity assigned both roles from receiving duplicates.
    const recipients = new Set<string>();

    for (const roleCode of roleCodes) {
      const role = await this.roleRepository.findByCode(roleCode);

      // Ignore missing or inactive administrative roles.
      if (role === null || !role.isActive) {
        continue;
      }

      // Convert the RolePublicId into the relationship-specific value object.
      const rolePublicId = new IdentityRoleRolePublicId(role.publicId.value);

      // Repository resolves identities with active, non-expired assignments.
      const identities =
        await this.identityRepository.findByActiveRole(rolePublicId);

      for (const identity of identities) {
        // Role assignment does not override the Identity lifecycle.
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

export default NewUserRegisteredAdminSubscriber;
