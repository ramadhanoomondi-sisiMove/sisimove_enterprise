// -----------------------------------------------------------------------------
// Identity — Create Verification Request Command Handler
// -----------------------------------------------------------------------------
//
// Application handler for creating and submitting a VerificationRequest
// within an existing Verification aggregate.
//
// Aggregate boundary:
//
// VerificationAggregate
// └── VerificationEntity
//     └── VerificationRequestEntity[]
//
// The handler:
// - validates the command boundary;
// - resolves the Verification aggregate through its owning Identity;
// - invokes VerificationAggregate.createRequest();
// - persists the complete Verification aggregate;
// - publishes domain events recorded by the aggregate.
//
// VerificationRequestEntity is an aggregate-owned child entity. It is never
// constructed, mutated, or persisted independently by this handler.
//
// Creating a request also submits it. The aggregate records the corresponding
// domain events:
// - VerificationRequestCreatedEvent;
// - VerificationRequestSubmittedEvent.
//
// The handler publishes these events through the EventPublisher after the
// aggregate has been persisted.
//
// Supported submission contexts are owned by VerificationAggregate:
// - initial evidence submission while Verification is PENDING;
// - DRIVER_LICENSE submission for an already verified MEMBER.
//
// The aggregate remains responsible for request type, lifecycle, uniqueness,
// ownership, timestamp, and domain-event invariants.
//
// This handler does not create Verification, construct entities, mutate
// Identity or Asset, access storage, approve/reject/cancel requests, grant
// verification, send notifications, or perform external side effects.
//
// Transaction ownership belongs to the application UnitOfWork. This handler
// deliberately does not create a Prisma transaction. Event publication must
// participate in the ambient UnitOfWork transaction through the transactional
// outbox.
// -----------------------------------------------------------------------------

import { Inject, Injectable } from '@nestjs/common';

import type { CommandHandler } from '../../../../foundation/kernel/application/command-handler';

import { EVENT_PUBLISHER } from '../../../../foundation/events/event-publisher.token';
import type { EventPublisher } from '../../../../foundation/events/event-publisher.interface';

import { IDENTITY_TOKENS } from '../identity.tokens';

import type { CreateVerificationRequestCommand } from '../commands/create-verification-request.command';

import type { VerificationRepository } from '../../domain/repositories/verification.repository';

import { VerificationInvariantException } from '../../domain/exceptions/verification-invariant.exception';

// =============================================================================
// Handler
// =============================================================================

@Injectable()
export class CreateVerificationRequestHandler implements CommandHandler<CreateVerificationRequestCommand> {
  public constructor(
    @Inject(IDENTITY_TOKENS.REPOSITORIES.VERIFICATION)
    private readonly verificationRepository: VerificationRepository,

    @Inject(EVENT_PUBLISHER)
    private readonly eventPublisher: EventPublisher,
  ) {}

  /**
   * Creates and submits one VerificationRequest through its owning aggregate.
   *
   * A successful execution persists the updated Verification aggregate,
   * including the newly added request and all existing request history.
   *
   * Domain events recorded by the aggregate are published through the
   * transactional event publisher after persistence.
   */
  public async execute(
    command: CreateVerificationRequestCommand,
  ): Promise<void> {
    // -------------------------------------------------------------------------
    // 1. Validate command boundary
    // -------------------------------------------------------------------------

    if (command === undefined || command === null) {
      throw new VerificationInvariantException(
        'Create verification request command is required.',
      );
    }

    if (
      command.identityPublicId === undefined ||
      command.identityPublicId === null
    ) {
      throw new VerificationInvariantException(
        'Verification request identity public ID is required.',
      );
    }

    if (command.type === undefined || command.type === null) {
      throw new VerificationInvariantException(
        'Verification request type is required.',
      );
    }

    if (command.assetPublicId === undefined || command.assetPublicId === null) {
      throw new VerificationInvariantException(
        'Verification request asset public ID is required.',
      );
    }

    if (
      typeof command.correlationId !== 'string' ||
      command.correlationId.trim().length === 0
    ) {
      throw new VerificationInvariantException(
        'Verification request correlation ID is required.',
      );
    }

    if (
      command.submittedAt !== undefined &&
      command.submittedAt !== null &&
      (!(command.submittedAt instanceof Date) ||
        Number.isNaN(command.submittedAt.getTime()))
    ) {
      throw new VerificationInvariantException(
        'Verification request submission timestamp must be a valid date.',
      );
    }

    // -------------------------------------------------------------------------
    // 2. Load the complete Verification aggregate
    // -------------------------------------------------------------------------
    //
    // The repository must rehydrate the aggregate root together with its
    // aggregate-owned VerificationRequestEntity collection.
    // -------------------------------------------------------------------------

    const aggregate = await this.verificationRepository.findByIdentityPublicId(
      command.identityPublicId,
    );

    if (aggregate === null) {
      throw new VerificationInvariantException(
        `Verification was not found for identity ${command.identityPublicId.value}.`,
      );
    }

    // -------------------------------------------------------------------------
    // 3. Create and submit through the aggregate
    // -------------------------------------------------------------------------
    //
    // The aggregate owns:
    // - lifecycle and supported submission-context rules;
    // - request type and Asset reference validation;
    // - one-pending-request-per-type invariant;
    // - VerificationRequestEntity construction and ownership;
    // - created/submitted domain-event recording;
    // - aggregate audit timestamp and consistency validation.
    //
    // Do not construct or mutate VerificationRequestEntity here.
    // -------------------------------------------------------------------------

    aggregate.createRequest(
      {
        type: command.type,
        assetPublicId: command.assetPublicId,
      },
      command.correlationId,
      command.submittedAt ?? new Date(),
    );

    // -------------------------------------------------------------------------
    // 4. Persist the complete aggregate
    // -------------------------------------------------------------------------
    //
    // The repository persists the new child as part of VerificationAggregate
    // and preserves all historical requests.
    //
    // When invoked inside the application's UnitOfWork, this save participates
    // in the transaction already established by that UnitOfWork.
    // -------------------------------------------------------------------------

    await this.verificationRepository.save(aggregate);

    // -------------------------------------------------------------------------
    // 5. Publish aggregate domain events
    // -------------------------------------------------------------------------
    //
    // Pull events from the same aggregate instance that was mutated and saved.
    //
    // createRequest() records:
    // - VerificationRequestCreatedEvent;
    // - VerificationRequestSubmittedEvent.
    //
    // EventPublisher writes these events through the transactional outbox.
    // They become available for dispatch after the surrounding UnitOfWork
    // commits successfully.
    //
    // Do not publish events from a separately reloaded aggregate instance.
    // -------------------------------------------------------------------------

    const domainEvents = aggregate.pullDomainEvents();

    if (domainEvents.length > 0) {
      await this.eventPublisher.publishAll(domainEvents);
    }
  }
}

export default CreateVerificationRequestHandler;
