// -----------------------------------------------------------------------------
// Identity — Reject Verification Request Command Handler
// -----------------------------------------------------------------------------
//
// Application orchestration for rejecting an individual Verification Request.
//
// Aggregate boundary:
//
// VerificationAggregate
// └── VerificationEntity
//     └── VerificationRequestEntity
//
// Responsibilities:
//
// - validate the command;
// - load the exact Verification aggregate;
// - confirm request ownership;
// - reject the request through VerificationAggregate;
// - persist the complete aggregate;
// - publish recorded domain events through the transactional outbox;
// - reload the persisted aggregate and request;
// - return the updated VerificationRequestEntity.
//
// Published domain event:
//
//     VerificationRequestRejectedEvent
//
// This handler does NOT reject the parent Verification aggregate.
//
// VerificationRejectedEvent belongs to the separate aggregate-level
// rejection workflow and its own command handler.
//
// -----------------------------------------------------------------------------

import { Inject, Injectable } from '@nestjs/common';

import type { CommandHandler } from '../../../../foundation/kernel/application/command-handler';

import { EVENT_PUBLISHER } from '../../../../foundation/events/event-publisher.token';
import type { EventPublisher } from '../../../../foundation/events/event-publisher.interface';

import type { UnitOfWork } from '../../../../foundation/persistence/unit-of-work.interface';
import { UNIT_OF_WORK } from '../../../../foundation/persistence/unit-of-work.token';

import { IDENTITY_TOKENS } from '../identity.tokens';

import type { RejectVerificationRequestCommand } from '../commands/reject-verification-request.command';

import type { VerificationRepository } from '../../domain/repositories/verification.repository';

import type { VerificationRequestEntity } from '../../domain/entities';

import { VerificationInvariantException } from '../../domain/exceptions/verification-invariant.exception';

// =============================================================================
// Handler
// =============================================================================

@Injectable()
export class RejectVerificationRequestHandler implements CommandHandler<
  RejectVerificationRequestCommand,
  VerificationRequestEntity
> {
  public constructor(
    @Inject(IDENTITY_TOKENS.REPOSITORIES.VERIFICATION)
    private readonly verificationRepository: VerificationRepository,

    @Inject(UNIT_OF_WORK)
    private readonly unitOfWork: UnitOfWork,

    @Inject(EVENT_PUBLISHER)
    private readonly eventPublisher: EventPublisher,
  ) {}

  // ---------------------------------------------------------------------------
  // Execute
  // ---------------------------------------------------------------------------

  public async execute(
    command: RejectVerificationRequestCommand,
  ): Promise<VerificationRequestEntity> {
    // -------------------------------------------------------------------------
    // 1. Validate command
    // -------------------------------------------------------------------------

    if (command === undefined || command === null) {
      throw new VerificationInvariantException(
        'Reject verification request command is required.',
      );
    }

    if (
      command.verificationPublicId === undefined ||
      command.verificationPublicId === null
    ) {
      throw new VerificationInvariantException(
        'Verification public ID is required.',
      );
    }

    if (
      command.requestPublicId === undefined ||
      command.requestPublicId === null
    ) {
      throw new VerificationInvariantException(
        'Verification request public ID is required.',
      );
    }

    if (
      command.reviewedByPublicId === undefined ||
      command.reviewedByPublicId === null
    ) {
      throw new VerificationInvariantException(
        'Verification request reviewer public ID is required.',
      );
    }

    if (
      typeof command.reason !== 'string' ||
      command.reason.trim().length === 0
    ) {
      throw new VerificationInvariantException(
        'Verification request rejection reason is required.',
      );
    }

    if (
      typeof command.correlationId !== 'string' ||
      command.correlationId.trim().length === 0
    ) {
      throw new VerificationInvariantException(
        'Verification request rejection correlation ID is required.',
      );
    }

    if (
      command.reviewedAt !== undefined &&
      command.reviewedAt !== null &&
      (!(command.reviewedAt instanceof Date) ||
        Number.isNaN(command.reviewedAt.getTime()))
    ) {
      throw new VerificationInvariantException(
        'Verification request review timestamp must be a valid date.',
      );
    }

    // -------------------------------------------------------------------------
    // 2. Execute rejection workflow atomically
    // -------------------------------------------------------------------------

    return this.unitOfWork.execute(async () => {
      // -----------------------------------------------------------------------
      // 2.1 Load the exact Verification aggregate
      // -----------------------------------------------------------------------

      const aggregate = await this.verificationRepository.findByPublicId(
        command.verificationPublicId,
      );

      if (aggregate === null) {
        throw new VerificationInvariantException(
          `Verification ${command.verificationPublicId.value} was not found.`,
        );
      }

      // Preserve identifiers for validating the reloaded aggregate.
      const verificationPublicId = aggregate.publicId;
      const requestPublicId = command.requestPublicId;

      // -----------------------------------------------------------------------
      // 2.2 Confirm the request belongs to this aggregate
      // -----------------------------------------------------------------------

      const existingRequest = aggregate.getRequest(requestPublicId);

      if (existingRequest === null || existingRequest === undefined) {
        throw new VerificationInvariantException(
          `Verification request ${requestPublicId.value} was not found in verification ${verificationPublicId.value}.`,
        );
      }

      // -----------------------------------------------------------------------
      // 2.3 Apply request rejection through VerificationAggregate
      // -----------------------------------------------------------------------
      //
      // The aggregate owns:
      // - request ownership and lifecycle validation;
      // - reviewer validation;
      // - rejection reason and review timestamp;
      // - request-level rejection state;
      // - VerificationRequestRejectedEvent recording.
      //
      // This operation does not automatically reject the parent aggregate.
      //
      // -----------------------------------------------------------------------

      aggregate.rejectRequest(
        requestPublicId,
        command.reviewedByPublicId,
        command.reason,
        command.correlationId,
        command.reviewedAt,
      );

      // -----------------------------------------------------------------------
      // 2.4 Persist the complete aggregate
      // -----------------------------------------------------------------------

      await this.verificationRepository.save(aggregate);

      // -----------------------------------------------------------------------
      // 2.5 Publish aggregate domain events
      // -----------------------------------------------------------------------
      //
      // Pull events from the same aggregate instance that was rejected
      // and persisted.
      //
      // This operation records VerificationRequestRejectedEvent.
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
      // 2.6 Reload the persisted aggregate
      // -----------------------------------------------------------------------

      const savedAggregate =
        await this.verificationRepository.findByPublicId(verificationPublicId);

      if (savedAggregate === null) {
        throw new VerificationInvariantException(
          'Verification could not be reloaded after request rejection.',
        );
      }

      // -----------------------------------------------------------------------
      // 2.7 Verify aggregate identity
      // -----------------------------------------------------------------------

      if (!savedAggregate.publicId.equals(verificationPublicId)) {
        throw new VerificationInvariantException(
          'The reloaded verification does not match the rejected request verification.',
        );
      }

      // -----------------------------------------------------------------------
      // 2.8 Resolve the updated request
      // -----------------------------------------------------------------------

      const savedRequest = savedAggregate.getRequest(requestPublicId);

      if (savedRequest === null || savedRequest === undefined) {
        throw new VerificationInvariantException(
          'The rejected verification request could not be reloaded.',
        );
      }

      // -----------------------------------------------------------------------
      // 2.9 Return the persisted request
      // -----------------------------------------------------------------------

      return savedRequest;
    });
  }
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default RejectVerificationRequestHandler;
