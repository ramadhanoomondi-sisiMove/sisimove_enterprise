// -----------------------------------------------------------------------------
// Journey — Complete Journey Command Handler
// -----------------------------------------------------------------------------
//
// Responsibilities:
//
// - perform the final verification gate before completing a Journey;
// - verify the associated Journey Completion aggregate;
// - verify at least one active passenger confirmation against its actual
//   Journey Booking aggregate;
// - reject completion when an active dispute exists;
// - reject completion when a settlement already exists;
// - complete and persist the Journey;
// - publish the Journey's domain events through the transactional outbox.
//
// Aggregate boundaries:
//
// JourneyAggregate
// JourneyCompletionAggregate
// JourneyBookingAggregate
// JourneySettlementAggregate
//
// This handler does not create, submit, or process a settlement.
// -----------------------------------------------------------------------------

import { Inject, Injectable } from '@nestjs/common';

// -----------------------------------------------------------------------------
// Application Contracts
// -----------------------------------------------------------------------------

import type { CommandHandler } from '../../../../../foundation/kernel/application/command-handler';

import { EVENT_PUBLISHER } from '../../../../../foundation/events/event-publisher.token';

import type { EventPublisher } from '../../../../../foundation/events/event-publisher.interface';

// -----------------------------------------------------------------------------
// Infrastructure
// -----------------------------------------------------------------------------

import { PrismaUnitOfWork } from '../../../../../infrastructure/persistence/prisma-unit-of-work';

// -----------------------------------------------------------------------------
// Command
// -----------------------------------------------------------------------------

import type { CompleteJourneyCommand } from '../../commands/journey/complete-journey.command';

// -----------------------------------------------------------------------------
// Journey Domain
// -----------------------------------------------------------------------------

import { JourneyNotFoundException } from '../../../domain/exceptions';

import type { JourneyRepository } from '../../../domain/repositories/journey.repository';

import { JourneyPublicId } from '../../../domain/value-objects/journey-public-id.vo';

// -----------------------------------------------------------------------------
// Journey Completion Domain
// -----------------------------------------------------------------------------

import type { JourneyCompletionRepository } from '../../../../journey-completion/domain/repositories/journey-completion.repository';

import { JourneyCompletionInvariantException } from '../../../../journey-completion/domain/exceptions';

import { JourneyCompletionJourneyPublicId } from '../../../../journey-completion/domain/value-objects/journey-completion-journey-public-id.vo';

// -----------------------------------------------------------------------------
// Journey Booking Domain
// -----------------------------------------------------------------------------

import type { JourneyBookingRepository } from '../../../../journey-booking/domain/repositories/journey-booking.repository';

import { JourneyBookingPublicId } from '../../../../journey-booking/domain/value-objects/journey-booking-public-id.vo';

import { JourneyBookingPassengerPublicId } from '../../../../journey-booking/domain/value-objects/journey-booking-passenger-public-id.vo';

// -----------------------------------------------------------------------------
// Journey Settlement Domain
// -----------------------------------------------------------------------------

import type { JourneySettlementRepository } from '../../../../journey-completion/domain/repositories/journey-settlement.repository';

// -----------------------------------------------------------------------------
// Dependency Injection Tokens
// -----------------------------------------------------------------------------

import { JOURNEY_TOKENS } from '../../journey.tokens';

import { JOURNEY_COMPLETION_TOKENS } from '../../../../journey-completion/application/journey-completion.tokens';

import { JOURNEY_BOOKING_TOKENS } from '../../../../journey-booking/application/journey-booking.tokens';

import { JOURNEY_SETTLEMENT_TOKENS } from '../../../../journey-completion/application/journey-settlement.tokens';

// =============================================================================
// Handler
// =============================================================================

@Injectable()
export class CompleteJourneyHandler implements CommandHandler<
  CompleteJourneyCommand,
  void
> {
  public constructor(
    @Inject(JOURNEY_TOKENS.REPOSITORY)
    private readonly journeyRepository: JourneyRepository,

    @Inject(JOURNEY_COMPLETION_TOKENS.REPOSITORY)
    private readonly journeyCompletionRepository: JourneyCompletionRepository,

    @Inject(JOURNEY_BOOKING_TOKENS.REPOSITORY)
    private readonly journeyBookingRepository: JourneyBookingRepository,

    @Inject(JOURNEY_SETTLEMENT_TOKENS.REPOSITORY)
    private readonly journeySettlementRepository: JourneySettlementRepository,

    @Inject(EVENT_PUBLISHER)
    private readonly eventPublisher: EventPublisher,

    private readonly unitOfWork: PrismaUnitOfWork,
  ) {}

  // ---------------------------------------------------------------------------
  // Execute
  // ---------------------------------------------------------------------------

  public async execute(command: CompleteJourneyCommand): Promise<void> {
    const journeyPublicId = new JourneyPublicId(command.journeyPublicId);

    await this.unitOfWork.execute(async () => {
      // =======================================================================
      // 1. Resolve Journey
      // =======================================================================

      const journey =
        await this.journeyRepository.findByPublicId(journeyPublicId);

      if (journey === null) {
        throw new JourneyNotFoundException();
      }

      if (!journey.canComplete()) {
        throw new JourneyCompletionInvariantException(
          'Journey cannot be completed because it is not in progress.',
        );
      }

      // =======================================================================
      // 2. Resolve Journey Completion Root
      // =======================================================================

      const completionRoot =
        await this.journeyCompletionRepository.findJourneyCompletionByJourneyPublicId(
          new JourneyCompletionJourneyPublicId(journeyPublicId.value),
        );

      if (completionRoot === null) {
        throw new JourneyCompletionInvariantException(
          'Journey cannot be completed without a Journey Completion record.',
        );
      }

      // =======================================================================
      // 3. Rehydrate Journey Completion Aggregate
      // =======================================================================

      const completion = await this.journeyCompletionRepository.findById(
        completionRoot.id,
      );

      if (completion === null) {
        throw new JourneyCompletionInvariantException(
          'Journey Completion aggregate could not be rehydrated.',
        );
      }

      // =======================================================================
      // 4. Verify Aggregate Structure and Consistency
      // =======================================================================

      if (!completion.hasValidStructure()) {
        throw new JourneyCompletionInvariantException(
          'Journey Completion aggregate has an invalid structure.',
        );
      }

      if (!completion.hasConsistentConfirmations()) {
        throw new JourneyCompletionInvariantException(
          'Journey Completion confirmations are inconsistent.',
        );
      }

      if (!completion.hasConsistentConfirmationCount()) {
        throw new JourneyCompletionInvariantException(
          'Journey Completion confirmation count is inconsistent.',
        );
      }

      // =======================================================================
      // 5. Verify Journey Association
      // =======================================================================

      if (
        !completion.belongsToJourney(
          new JourneyCompletionJourneyPublicId(journey.publicId.value),
        )
      ) {
        throw new JourneyCompletionInvariantException(
          'Journey Completion does not belong to the requested Journey.',
        );
      }

      // =======================================================================
      // 6. Verify Provider Association
      // =======================================================================

      if (
        completion.providerPublicId.value !== journey.providerPublicId.value
      ) {
        throw new JourneyCompletionInvariantException(
          'Journey Completion provider does not match the Journey provider.',
        );
      }

      // =======================================================================
      // 7. Verify Completion Lifecycle
      // =======================================================================

      if (!completion.isConfirmed()) {
        throw new JourneyCompletionInvariantException(
          'Journey Completion must be CONFIRMED before the Journey can complete.',
        );
      }

      // =======================================================================
      // 8. Reject Active Disputes
      // =======================================================================

      if (completion.activeDispute !== undefined) {
        throw new JourneyCompletionInvariantException(
          'Journey cannot be completed while an active completion dispute exists.',
        );
      }

      // =======================================================================
      // 9. Resolve Active Passenger Confirmations
      // =======================================================================

      const activePassengerConfirmations =
        completion.activeConfirmations.filter(
          (confirmation) =>
            confirmation.isPassenger() && confirmation.isConfirmed(),
        );

      if (activePassengerConfirmations.length === 0) {
        throw new JourneyCompletionInvariantException(
          'Journey requires at least one active passenger confirmation.',
        );
      }

      // =======================================================================
      // 10. Verify Passenger Confirmations Against Their Booking Aggregates
      // =======================================================================

      for (const confirmation of activePassengerConfirmations) {
        // ---------------------------------------------------------------------
        // Resolve and validate the optional booking reference.
        // ---------------------------------------------------------------------

        const bookingPublicId = confirmation.bookingPublicId;

        if (!confirmation.hasBooking() || !bookingPublicId) {
          throw new JourneyCompletionInvariantException(
            'An active passenger confirmation must reference a Journey Booking.',
          );
        }

        // ---------------------------------------------------------------------
        // Resolve the actual Journey Booking aggregate.
        // ---------------------------------------------------------------------

        const booking = await this.journeyBookingRepository.findByPublicId(
          new JourneyBookingPublicId(bookingPublicId.value),
        );

        if (booking === null) {
          throw new JourneyCompletionInvariantException(
            'Passenger confirmation references a Journey Booking that does not exist.',
          );
        }

        // ---------------------------------------------------------------------
        // Booking must belong to this Journey.
        // ---------------------------------------------------------------------

        if (!booking.belongsToJourney(journeyPublicId)) {
          throw new JourneyCompletionInvariantException(
            'Passenger confirmation references a booking belonging to another Journey.',
          );
        }

        // ---------------------------------------------------------------------
        // Booking passenger must match confirmation member.
        // ---------------------------------------------------------------------

        if (
          !booking.belongsToPassenger(
            new JourneyBookingPassengerPublicId(
              confirmation.memberPublicId.value,
            ),
          )
        ) {
          throw new JourneyCompletionInvariantException(
            'Passenger confirmation member does not match the booking passenger.',
          );
        }

        // ---------------------------------------------------------------------
        // Booking must be confirmed.
        // ---------------------------------------------------------------------

        if (!booking.status.isConfirmed()) {
          throw new JourneyCompletionInvariantException(
            'Passenger confirmation references a booking that is not CONFIRMED.',
          );
        }
      }

      // =======================================================================
      // 11. Verify No Existing Settlement
      // =======================================================================

      const settlementExists =
        await this.journeySettlementRepository.existsByCompletionId(
          completion.aggregateId,
        );

      if (settlementExists) {
        throw new JourneyCompletionInvariantException(
          'A Journey Settlement already exists for this Journey Completion.',
        );
      }

      // =======================================================================
      // 12. Complete Journey
      // =======================================================================

      const completedAt = command.completedAt ?? new Date();

      journey.complete(command.correlationId, command.causationId, completedAt);

      // =======================================================================
      // 13. Persist Journey
      // =======================================================================

      await this.journeyRepository.save(journey);

      // =======================================================================
      // 14. Publish Domain Events
      // =======================================================================

      const domainEvents = journey.pullDomainEvents();

      if (domainEvents.length > 0) {
        await this.eventPublisher.publishAll(domainEvents);
      }
    });
  }
}
