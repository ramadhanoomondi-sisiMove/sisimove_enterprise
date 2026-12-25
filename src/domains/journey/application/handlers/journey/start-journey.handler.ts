
// -----------------------------------------------------------------------------
// sisiMove — Start Journey Command Handler
// -----------------------------------------------------------------------------
//
// Application-layer command handler responsible for starting a Journey
// aggregate.
//
// Responsibilities:
// - convert the primitive Journey public identifier into its domain Value
//   Object;
// - resolve the Journey aggregate;
// - delegate the start operation to the Journey aggregate;
// - persist the resulting aggregate state;
// - collect domain events recorded by the aggregate;
// - publish domain events through the EventPublisher.
//
// Architectural rules:
// - Commands remain primitive application messages.
// - The application handler converts primitive command values into domain
//   Value Objects at the application-to-domain boundary.
// - Journey lifecycle invariants remain inside JourneyAggregate.start(...).
// - JourneyAggregate owns the JourneyStartedEvent.
// - EventPublisher persists domain events through EventStore.
// - The handler performs application orchestration only.
// - Repository dependencies are resolved through the application token.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Foundation
// -----------------------------------------------------------------------------

import { Inject, Injectable } from '@nestjs/common';

import type { CommandHandler } from '../../../../../foundation/kernel/application/command-handler';

import { EVENT_PUBLISHER } from '../../../../../foundation/events/event-publisher.token';
import type { EventPublisher } from '../../../../../foundation/events/event-publisher.interface';

// -----------------------------------------------------------------------------
// Command
// -----------------------------------------------------------------------------

import type { StartJourneyCommand } from '../../commands/journey/start-journey.command';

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

// -----------------------------------------------------------------------------
// Handler
// -----------------------------------------------------------------------------

@Injectable()
export class StartJourneyHandler implements CommandHandler<
  StartJourneyCommand,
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
  ) {}

  // ===========================================================================
  // Execute
  // ===========================================================================

  public async execute(command: StartJourneyCommand): Promise<void> {
    // -------------------------------------------------------------------------
    // 1. Resolve Journey Public ID
    // -------------------------------------------------------------------------

    const journeyPublicId = new JourneyPublicId(command.journeyPublicId);

    // -------------------------------------------------------------------------
    // 2. Resolve Journey Aggregate
    // -------------------------------------------------------------------------

    const journey =
      await this.journeyRepository.findByPublicId(journeyPublicId);

    if (journey === null) {
      throw new JourneyNotFoundException();
    }

    // -------------------------------------------------------------------------
    // 3. Domain Mutation
    //
    // JourneyAggregate owns:
    // - validation of the current Journey lifecycle state;
    // - transition to STARTED;
    // - lifecycle timestamp updates;
    // - version increment;
    // - recording JourneyStartedEvent.
    //
    // -------------------------------------------------------------------------

    journey.start(
      command.correlationId,
      command.causationId,
      command.startedAt ?? new Date(),
    );

    // -------------------------------------------------------------------------
    // 4. Persist Journey Aggregate
    // -------------------------------------------------------------------------

    await this.journeyRepository.save(journey);

    // -------------------------------------------------------------------------
    // 5. Collect Journey Domain Events
    // -------------------------------------------------------------------------

    const domainEvents = journey.pullDomainEvents();

    // -------------------------------------------------------------------------
    // 6. Persist Domain Events Through EventPublisher
    // -------------------------------------------------------------------------

    if (domainEvents.length > 0) {
      await this.eventPublisher.publishAll(domainEvents);
    }
  }
}

// =============================================================================
// Default Export
// =============================================================================

export default StartJourneyHandler;
