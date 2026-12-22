// -----------------------------------------------------------------------------
// Identity — Create Verification Command Handler
// -----------------------------------------------------------------------------
//
// Application handler for creating a Verification aggregate.
//
// Aggregate boundary:
//
// VerificationAggregate
// └── VerificationEntity
//     └── VerificationRequestEntity[]
//
// The handler:
// - validates the command boundary;
// - checks Identity → Verification uniqueness;
// - creates the aggregate through VerificationAggregate.create();
// - verifies the aggregate retained the authoritative Identity public ID;
// - persists the complete aggregate;
// - publishes domain events recorded by the aggregate;
// - returns the created aggregate.
//
// VerificationAggregate.create() owns entity construction, public ID
// generation, initial state, invariant validation, and domain-event recording.
//
// Creating a Verification aggregate does not create or submit evidence.
// VerificationRequest creation is a separate application operation.
//
// The handler does not construct or mutate entities directly, modify Identity,
// perform Asset/storage operations, send notifications, or perform external
// side effects.
//
// The application UnitOfWork owns transaction coordination. The repository
// participates in the ambient transaction and does not create its own.
//
// Domain events are published through EventPublisher and persisted through
// the transactional outbox within the ambient UnitOfWork transaction.
// -----------------------------------------------------------------------------

import { Inject, Injectable } from '@nestjs/common';

import type { CommandHandler } from '../../../../foundation/kernel/application/command-handler';

import { EVENT_PUBLISHER } from '../../../../foundation/events/event-publisher.token';
import type { EventPublisher } from '../../../../foundation/events/event-publisher.interface';

import { IDENTITY_TOKENS } from '../identity.tokens';

import type { CreateVerificationCommand } from '../commands/create-verification.command';

import { VerificationAggregate } from '../../domain/aggregates/verification.aggregate';

import type { VerificationRepository } from '../../domain/repositories/verification.repository';

import { VerificationInvariantException } from '../../domain/exceptions/verification-invariant.exception';

// =============================================================================
// Handler
// =============================================================================

@Injectable()
export class CreateVerificationHandler implements CommandHandler<
  CreateVerificationCommand,
  VerificationAggregate
> {
  public constructor(
    @Inject(IDENTITY_TOKENS.REPOSITORIES.VERIFICATION)
    private readonly verificationRepository: VerificationRepository,

    @Inject(EVENT_PUBLISHER)
    private readonly eventPublisher: EventPublisher,
  ) {}

  /**
   * Creates one empty Verification aggregate for the supplied Identity.
   *
   * Initial aggregate state is owned by VerificationAggregate.create().
   * No VerificationRequest is created by this use case.
   *
   * Domain events recorded during aggregate creation are published through
   * the transactional event publisher after persistence.
   */
  public async execute(
    command: CreateVerificationCommand,
  ): Promise<VerificationAggregate> {
    // -------------------------------------------------------------------------
    // 1. Validate command boundary
    // -------------------------------------------------------------------------

    if (command === undefined || command === null) {
      throw new VerificationInvariantException(
        'Create verification command is required.',
      );
    }

    if (
      command.identityPublicId === undefined ||
      command.identityPublicId === null
    ) {
      throw new VerificationInvariantException(
        'Verification identity public ID is required.',
      );
    }

    if (
      typeof command.correlationId !== 'string' ||
      command.correlationId.trim().length === 0
    ) {
      throw new VerificationInvariantException(
        'Verification creation correlation ID is required.',
      );
    }

    if (
      command.createdAt !== undefined &&
      command.createdAt !== null &&
      (!(command.createdAt instanceof Date) ||
        Number.isNaN(command.createdAt.getTime()))
    ) {
      throw new VerificationInvariantException(
        'Verification creation timestamp must be a valid date.',
      );
    }

    // -------------------------------------------------------------------------
    // 2. Enforce Identity → Verification uniqueness
    // -------------------------------------------------------------------------
    //
    // This check provides a clear application-level outcome.
    //
    // It is not sufficient by itself to protect against concurrent creation.
    // The database unique constraint on Verification.identityId remains the
    // final concurrency guard. The surrounding UnitOfWork owns transaction
    // coordination; this handler does not create a transaction.
    // -------------------------------------------------------------------------

    const alreadyExists =
      await this.verificationRepository.existsByIdentityPublicId(
        command.identityPublicId,
      );

    if (alreadyExists) {
      throw new VerificationInvariantException(
        `Verification already exists for identity ${command.identityPublicId.value}.`,
      );
    }

    // -------------------------------------------------------------------------
    // 3. Create aggregate through its factory
    // -------------------------------------------------------------------------
    //
    // Factory owns:
    // - VerificationEntity construction;
    // - VerificationPublicId generation;
    // - initial status = PENDING;
    // - initial level = NONE;
    // - initial evidence flags = false;
    // - initial request collection = [];
    // - aggregate invariant validation;
    // - VerificationCreatedEvent recording.
    // -------------------------------------------------------------------------

    const aggregate = VerificationAggregate.create(
      {
        identityPublicId: command.identityPublicId,
      },
      command.correlationId,
      command.createdAt ?? new Date(),
    );

    // -------------------------------------------------------------------------
    // 4. Verify authoritative Identity reference
    // -------------------------------------------------------------------------
    //
    // The Identity public ID entering the application boundary is authoritative.
    // The aggregate must retain that exact public reference.
    //
    // Translation from Identity.publicId to Identity.id belongs exclusively
    // to repository infrastructure.
    // -------------------------------------------------------------------------

    if (aggregate.identityPublicId.value !== command.identityPublicId.value) {
      throw new VerificationInvariantException(
        `Verification aggregate identity mismatch: command identity "${command.identityPublicId.value}" does not match aggregate identity "${aggregate.identityPublicId.value}".`,
      );
    }

    // -------------------------------------------------------------------------
    // 5. Persist aggregate
    // -------------------------------------------------------------------------
    //
    // The Verification aggregate is the unit of persistence. At creation,
    // it contains no VerificationRequest children.
    //
    // The repository resolves public references to Prisma persistence IDs and
    // participates in the ambient UnitOfWork transaction when one is active.
    // -------------------------------------------------------------------------

    await this.verificationRepository.create(aggregate);

    // -------------------------------------------------------------------------
    // 6. Publish aggregate domain events
    // -------------------------------------------------------------------------
    //
    // VerificationAggregate.create() records VerificationCreatedEvent.
    //
    // Pull the event from the same aggregate instance that was persisted.
    // EventPublisher writes it through the transactional outbox.
    //
    // When this handler is called inside SubmitVerificationRequestHandler's
    // UnitOfWork, the event publication participates in that transaction.
    // The event becomes available for dispatch only after successful commit.
    // -------------------------------------------------------------------------

    const domainEvents = aggregate.pullDomainEvents();

    if (domainEvents.length > 0) {
      await this.eventPublisher.publishAll(domainEvents);
    }

    // -------------------------------------------------------------------------
    // 7. Return aggregate
    // -------------------------------------------------------------------------

    return aggregate;
  }
}

export default CreateVerificationHandler;
