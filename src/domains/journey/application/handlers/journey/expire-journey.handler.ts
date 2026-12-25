// -----------------------------------------------------------------------------
// Path: src/domains/journey/application/handlers/journey/expire-journey.handler.ts
// -----------------------------------------------------------------------------
//
// sisiMove — Expire Journey Command Handler
//
// Application handler responsible for expiring a Journey aggregate.
//
// Responsibilities:
// - convert the primitive Journey public identifier into its Value Object;
// - resolve the Journey aggregate;
// - delegate expiration to JourneyAggregate;
// - persist the resulting aggregate state;
// - collect recorded domain events;
// - publish domain events through the transactional outbox.
//
// Domain event ownership:
// JourneyAggregate owns JourneyExpiredEvent.
//
// Transaction ownership:
// PrismaUnitOfWork ensures aggregate persistence and event persistence
// participate in the same ambient transaction.
//
// -----------------------------------------------------------------------------

import { Inject, Injectable } from '@nestjs/common';

// -----------------------------------------------------------------------------
// Foundation — Application
// -----------------------------------------------------------------------------

import type { CommandHandler } from '../../../../../foundation/kernel/application/command-handler';

// -----------------------------------------------------------------------------
// Foundation — Events
// -----------------------------------------------------------------------------

import { EVENT_PUBLISHER } from '../../../../../foundation/events/event-publisher.token';
import type { EventPublisher } from '../../../../../foundation/events/event-publisher.interface';

// -----------------------------------------------------------------------------
// Transaction
// -----------------------------------------------------------------------------

import { PrismaUnitOfWork } from '../../../../../infrastructure/persistence/prisma-unit-of-work';

// -----------------------------------------------------------------------------
// Command
// -----------------------------------------------------------------------------

import type { ExpireJourneyCommand } from '../../commands/journey/expire-journey.command';

// -----------------------------------------------------------------------------
// Exceptions
// -----------------------------------------------------------------------------

import { JourneyNotFoundException } from '../../../domain/exceptions';

// -----------------------------------------------------------------------------
// Repository
// -----------------------------------------------------------------------------

import type { JourneyRepository } from '../../../domain/repositories/journey.repository';

// -----------------------------------------------------------------------------
// Value Objects
// -----------------------------------------------------------------------------

import { JourneyPublicId } from '../../../domain/value-objects/journey-public-id.vo';

// -----------------------------------------------------------------------------
// Application Tokens
// -----------------------------------------------------------------------------

import { JOURNEY_TOKENS } from '../../journey.tokens';

// =============================================================================
// Handler
// =============================================================================

@Injectable()
export class ExpireJourneyHandler implements CommandHandler<
  ExpireJourneyCommand,
  void
> {
  // ===========================================================================
  // Constructor
  // ===========================================================================

  public constructor(
    @Inject(JOURNEY_TOKENS.REPOSITORY)
    private readonly journeyRepository: JourneyRepository,

    @Inject(EVENT_PUBLISHER)
    private readonly eventPublisher: EventPublisher,

    private readonly unitOfWork: PrismaUnitOfWork,
  ) {}

  // ===========================================================================
  // Execute
  // ===========================================================================

  public async execute(command: ExpireJourneyCommand): Promise<void> {
    // -------------------------------------------------------------------------
    // 1. Resolve Journey Public ID
    // -------------------------------------------------------------------------

    const journeyPublicId = new JourneyPublicId(command.journeyPublicId);

    // -------------------------------------------------------------------------
    // 2. Expire Journey and Persist Domain Events Atomically
    // -------------------------------------------------------------------------

    await this.unitOfWork.execute(async () => {
      // -----------------------------------------------------------------------
      // 2.1 Resolve Journey Aggregate
      // -----------------------------------------------------------------------

      const journey =
        await this.journeyRepository.findByPublicId(journeyPublicId);

      if (journey === null) {
        throw new JourneyNotFoundException();
      }

      // -----------------------------------------------------------------------
      // 2.2 Expire Journey
      // -----------------------------------------------------------------------
      //
      // JourneyAggregate owns:
      // - expiration lifecycle validation;
      // - JourneyEntity state mutation;
      // - JourneyExpiredEvent recording;
      // - correlation and causation metadata.
      //
      // -----------------------------------------------------------------------

      journey.expire(
        command.correlationId,
        command.causationId,
        command.expiredAt ?? new Date(),
      );

      // -----------------------------------------------------------------------
      // 2.3 Persist Journey Aggregate
      // -----------------------------------------------------------------------

      await this.journeyRepository.save(journey);

      // -----------------------------------------------------------------------
      // 2.4 Collect Journey Domain Events
      // -----------------------------------------------------------------------

      const domainEvents = journey.pullDomainEvents();

      // -----------------------------------------------------------------------
      // 2.5 Persist Domain Events Through Transactional Outbox
      // -----------------------------------------------------------------------

      if (domainEvents.length > 0) {
        await this.eventPublisher.publishAll(domainEvents);
      }
    });
  }
}

// =============================================================================
// Default Export
// =============================================================================

export default ExpireJourneyHandler;
