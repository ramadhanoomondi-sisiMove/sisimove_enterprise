/**
 * sisiMove — Expire Verification Command Handler
 *
 * Expires an existing Verification aggregate, persists the transition,
 * publishes its domain events through the transactional outbox, reloads the
 * saved aggregate, and returns it for the REST response.
 *
 * VerificationAggregate remains responsible for lifecycle validation.
 *
 * The handler does not directly construct or mutate domain entities,
 * modify Identity or Roles, delete verification evidence, or send
 * notifications.
 */

import { Inject, Injectable } from '@nestjs/common';

import type { CommandHandler } from '../../../../foundation/kernel/application/command-handler';

import { EVENT_PUBLISHER } from '../../../../foundation/events/event-publisher.token';
import type { EventPublisher } from '../../../../foundation/events/event-publisher.interface';

import type { UnitOfWork } from '../../../../foundation/persistence/unit-of-work.interface';

import UNIT_OF_WORK from '@foundation/persistence/unit-of-work.token';

import { IDENTITY_TOKENS } from '../identity.tokens';

import type { ExpireVerificationCommand } from '../commands/expire-verification.command';

import type { VerificationAggregate } from '../../domain/aggregates/verification.aggregate';

import type { VerificationRepository } from '../../domain/repositories/verification.repository';

import { VerificationInvariantException } from '../../domain/exceptions/verification-invariant.exception';

// =============================================================================
// Handler
// =============================================================================

@Injectable()
export class ExpireVerificationHandler implements CommandHandler<
  ExpireVerificationCommand,
  VerificationAggregate
> {
  public constructor(
    @Inject(IDENTITY_TOKENS.REPOSITORIES.VERIFICATION)
    private readonly verificationRepository: VerificationRepository,

    @Inject(UNIT_OF_WORK)
    private readonly unitOfWork: UnitOfWork,

    @Inject(EVENT_PUBLISHER)
    private readonly eventPublisher: EventPublisher,
  ) {}

  /**
   * Expires an existing verified aggregate.
   *
   * The aggregate determines whether expiration is allowed.
   *
   * The handler persists the aggregate and publishes its recorded domain
   * events through the transactional outbox before reloading the saved
   * aggregate for the REST response.
   */
  public async execute(
    command: ExpireVerificationCommand,
  ): Promise<VerificationAggregate> {
    // -------------------------------------------------------------------------
    // 1. Validate command
    // -------------------------------------------------------------------------

    if (command === undefined || command === null) {
      throw new VerificationInvariantException(
        'Expire verification command is required.',
      );
    }

    // -------------------------------------------------------------------------
    // 2. Validate target identity
    // -------------------------------------------------------------------------

    if (
      command.identityPublicId === undefined ||
      command.identityPublicId === null
    ) {
      throw new VerificationInvariantException(
        'Verification identity public ID is required.',
      );
    }

    // -------------------------------------------------------------------------
    // 3. Validate correlation ID
    // -------------------------------------------------------------------------

    if (
      typeof command.correlationId !== 'string' ||
      command.correlationId.trim().length === 0
    ) {
      throw new VerificationInvariantException(
        'Verification correlation ID is required.',
      );
    }

    // -------------------------------------------------------------------------
    // 4. Validate expiration timestamp
    // -------------------------------------------------------------------------

    if (
      command.expiredAt !== undefined &&
      command.expiredAt !== null &&
      (!(command.expiredAt instanceof Date) ||
        Number.isNaN(command.expiredAt.getTime()))
    ) {
      throw new VerificationInvariantException(
        'Verification expiration timestamp must be a valid date.',
      );
    }

    // -------------------------------------------------------------------------
    // 5. Execute expiration atomically
    // -------------------------------------------------------------------------
    //
    // Verification persistence and transactional outbox publication must use
    // the same ambient transaction-scoped Prisma client.
    //
    // -------------------------------------------------------------------------

    return this.unitOfWork.execute(async () => {
      // -----------------------------------------------------------------------
      // 6. Load the aggregate through its owning identity
      // -----------------------------------------------------------------------

      const aggregate =
        await this.verificationRepository.findByIdentityPublicId(
          command.identityPublicId,
        );

      if (aggregate === null) {
        throw new VerificationInvariantException(
          `Verification was not found for identity ${command.identityPublicId.value}.`,
        );
      }

      // -----------------------------------------------------------------------
      // 7. Preserve aggregate identity
      // -----------------------------------------------------------------------

      const verificationPublicId = aggregate.publicId;

      // -----------------------------------------------------------------------
      // 8. Apply expiration through the aggregate
      // -----------------------------------------------------------------------
      //
      // Domain rules validate lifecycle status, expiration configuration,
      // timestamp and record the VerificationExpiredEvent.
      //
      // -----------------------------------------------------------------------

      aggregate.expire(command.correlationId, command.expiredAt);

      // -----------------------------------------------------------------------
      // 9. Persist the complete aggregate
      // -----------------------------------------------------------------------

      await this.verificationRepository.save(aggregate);

      // -----------------------------------------------------------------------
      // 10. Publish aggregate domain events
      // -----------------------------------------------------------------------
      //
      // Pull events from the same aggregate instance that was expired
      // and persisted.
      //
      // The aggregate records VerificationExpiredEvent.
      //
      // EventPublisher writes the event through the transactional outbox.
      // Dispatch becomes available after the surrounding UnitOfWork commits.
      //
      // -----------------------------------------------------------------------

      const domainEvents = aggregate.pullDomainEvents();

      if (domainEvents.length > 0) {
        await this.eventPublisher.publishAll(domainEvents);
      }

      // -----------------------------------------------------------------------
      // 11. Reload the persisted aggregate for the REST response
      // -----------------------------------------------------------------------

      const savedAggregate =
        await this.verificationRepository.findByIdentityPublicId(
          command.identityPublicId,
        );

      if (savedAggregate === null) {
        throw new VerificationInvariantException(
          'Verification could not be reloaded after expiration.',
        );
      }

      // -----------------------------------------------------------------------
      // 12. Verify aggregate identity
      // -----------------------------------------------------------------------

      if (!savedAggregate.publicId.equals(verificationPublicId)) {
        throw new VerificationInvariantException(
          'The reloaded verification does not match the expired verification.',
        );
      }

      // -----------------------------------------------------------------------
      // 13. Return the persisted aggregate
      // -----------------------------------------------------------------------

      return savedAggregate;
    });
  }
}

export default ExpireVerificationHandler;
