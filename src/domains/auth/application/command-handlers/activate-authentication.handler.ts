// -----------------------------------------------------------------------------
// Authentication — Activate Authentication Command Handler
// -----------------------------------------------------------------------------
//
// Application handler for activating an Authentication aggregate.
//
// Aggregate boundary:
//
// AuthenticationAggregate
// └── AuthenticationEntity
//
// Lifecycle transition:
//
//     PENDING → ACTIVE
//
// Responsibilities:
//
// - load the Authentication aggregate;
// - invoke AuthenticationAggregate.activate();
// - persist the updated aggregate;
// - pull pending domain events;
// - publish domain events through EventPublisher;
// - return the activated aggregate.
//
// TRANSACTION OWNERSHIP
//
// This handler does NOT create its own UnitOfWork.
//
// The calling workflow owns the transaction:
//
// - Registration: RegisterUserHandler owns the transaction.
// - Other workflows: their respective orchestration boundary owns it.
//
// EventPublisher persists StoredEvents and OutboxMessages using the
// ambient transaction context.
//
// The OutboxWorker dispatches committed events to subscribers.
//
// The handler does NOT:
//
// - create its own transaction;
// - dispatch events directly to EventBus;
// - construct AuthenticationActivatedEvent;
// - create notifications;
// - communicate with external systems;
// - access Prisma.
//
// DOMAIN EVENT
//
// AuthenticationAggregate.activate() owns the lifecycle transition
// and records AuthenticationActivatedEvent.
//
// This handler only publishes the events recorded by the aggregate.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// NestJS
// -----------------------------------------------------------------------------

import { Inject, Injectable } from '@nestjs/common';

// -----------------------------------------------------------------------------
// Foundation — Application
// -----------------------------------------------------------------------------

import type { CommandHandler } from '../../../../foundation/kernel/application/command-handler';

// -----------------------------------------------------------------------------
// Foundation — Events
// -----------------------------------------------------------------------------

import { EVENT_PUBLISHER } from '../../../../foundation/events/event-publisher.token';

import type { EventPublisher } from '../../../../foundation/events/event-publisher.interface';

// -----------------------------------------------------------------------------
// Authentication — Application Tokens
// -----------------------------------------------------------------------------

import { AUTH_TOKENS } from '../auth.tokens';

// -----------------------------------------------------------------------------
// Authentication — Command
// -----------------------------------------------------------------------------

import type { ActivateAuthenticationCommand } from '../commands/activate-authentication.command';

// -----------------------------------------------------------------------------
// Authentication — Domain Aggregate
// -----------------------------------------------------------------------------

import { AuthenticationAggregate } from '../../domain/aggregates/authentication.aggregate';

// -----------------------------------------------------------------------------
// Authentication — Domain Repository
// -----------------------------------------------------------------------------

import type { AuthenticationRepository } from '../../domain/repositories/authentication.repository';

// -----------------------------------------------------------------------------
// Authentication — Domain Exception
// -----------------------------------------------------------------------------

import { AuthenticationNotFoundException } from '../../domain/exceptions/authentication-not-found.exception';

// =============================================================================
// Handler
// =============================================================================

@Injectable()
export class ActivateAuthenticationHandler implements CommandHandler<
  ActivateAuthenticationCommand,
  AuthenticationAggregate
> {
  // ===========================================================================
  // Constructor
  // ===========================================================================

  public constructor(
    @Inject(AUTH_TOKENS.REPOSITORIES.AUTHENTICATION)
    private readonly authenticationRepository: AuthenticationRepository,

    @Inject(EVENT_PUBLISHER)
    private readonly eventPublisher: EventPublisher,
  ) {}

  // ===========================================================================
  // Execute
  // ===========================================================================

  public async execute(
    command: ActivateAuthenticationCommand,
  ): Promise<AuthenticationAggregate> {
    // -------------------------------------------------------------------------
    // 1. Load Authentication aggregate
    // -------------------------------------------------------------------------

    const aggregate = await this.authenticationRepository.findByPublicId(
      command.authenticationPublicId,
    );

    // -------------------------------------------------------------------------
    // 2. Enforce Authentication existence
    // -------------------------------------------------------------------------

    if (aggregate === null) {
      throw new AuthenticationNotFoundException(
        `Authentication ${command.authenticationPublicId.value} was not found.`,
      );
    }

    // -------------------------------------------------------------------------
    // 3. Activate Authentication
    // -------------------------------------------------------------------------
    //
    // AuthenticationAggregate owns:
    //
    // - lifecycle validation;
    // - AuthenticationEntity mutation;
    // - AuthenticationActivatedEvent recording;
    // - correlation and causation metadata.
    //
    // -------------------------------------------------------------------------

    aggregate.activate(command.correlationId, command.causationId);

    // -------------------------------------------------------------------------
    // 4. Persist Authentication aggregate
    // -------------------------------------------------------------------------

    await this.authenticationRepository.save(aggregate);

    // -------------------------------------------------------------------------
    // 5. Pull pending domain events
    // -------------------------------------------------------------------------
    //
    // pullDomainEvents() returns the pending events and clears the
    // aggregate's internal event collection.
    //
    // -------------------------------------------------------------------------

    const domainEvents = aggregate.pullDomainEvents();

    // -------------------------------------------------------------------------
    // 6. Publish domain events through the transactional outbox
    // -------------------------------------------------------------------------
    //
    // EventPublisher persists:
    //
    // - StoredEvent records;
    // - OutboxMessage records.
    //
    // These operations participate in the ambient transaction
    // established by the calling workflow.
    //
    // Events are NOT dispatched directly to subscribers here.
    //
    // The OutboxWorker handles dispatch after transaction commit.
    //
    // -------------------------------------------------------------------------

    if (domainEvents.length > 0) {
      await this.eventPublisher.publishAll(domainEvents);
    }

    // -------------------------------------------------------------------------
    // 7. Return activated Authentication aggregate
    // -------------------------------------------------------------------------

    return aggregate;
  }
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default ActivateAuthenticationHandler;
