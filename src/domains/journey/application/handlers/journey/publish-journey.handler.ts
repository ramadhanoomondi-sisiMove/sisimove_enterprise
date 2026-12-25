// -----------------------------------------------------------------------------
// Path: src/domains/journey/application/handlers/journey/publish-journey.handler.ts
// -----------------------------------------------------------------------------
//
// sisiMove — Publish Journey Command Handler
//
// Responsibilities:
// - resolve the active BOOKING commission rule;
// - load and validate the Journey aggregate;
// - publish and persist the Journey;
// - initialize the Journey Boarding aggregate;
// - register and board the provider;
// - persist boarding history;
// - collect domain events from both aggregates;
// - persist events through the transactional outbox.
//
// Transaction ownership:
// Journey publication, boarding initialization and event persistence
// participate in one PrismaUnitOfWork transaction.
//
// Domain event ownership:
// - JourneyAggregate owns Journey lifecycle events.
// - JourneyBoardingAggregate owns boarding lifecycle events.
// - EventPublisher persists events through EventStore.
//
// -----------------------------------------------------------------------------

import { Inject, Injectable } from '@nestjs/common';

import type { CommandHandler } from '../../../../../foundation/kernel/application/command-handler';

import { EVENT_PUBLISHER } from '../../../../../foundation/events/event-publisher.token';
import type { EventPublisher } from '../../../../../foundation/events/event-publisher.interface';

import { PrismaUnitOfWork } from '../../../../../infrastructure/persistence/prisma-unit-of-work';

import type { PublishJourneyCommand } from '../../commands/journey/publish-journey.command';

import { JourneyNotFoundException } from '../../../domain/exceptions';
import type { JourneyRepository } from '../../../domain/repositories/journey.repository';
import { JourneyPublicId } from '../../../domain/value-objects/journey-public-id.vo';
import { JOURNEY_TOKENS } from '../../journey.tokens';

import { COMMERCIAL_COMMISSION_RULE_TOKENS } from '../../../../commercial/application/commercial-commission-rule.tokens';
import { GetActiveCommercialCommissionRuleQuery } from '../../../../commercial/application/queries';
import { CommercialCommissionType } from '../../../../commercial/domain/value-objects/commercial-commission-type.vo';
import type { GetActiveCommercialCommissionRuleHandler } from '../../../../commercial/application/query-handlers';

import { JourneyBoardingAggregate } from '../../../../journey-boarding/domain/aggregates/journey-boarding.aggregate';

import { JourneyBoardingEntity } from '../../../../journey-boarding/domain/entities/journey-boarding.entity';
import { JourneyBoardingParticipantEntity } from '../../../../journey-boarding/domain/entities/journey-boarding-participant.entity';
import { JourneyBoardingEventEntity } from '../../../../journey-boarding/domain/entities/journey-boarding-event.entity';

import type { JourneyBoardingRepository } from '../../../../journey-boarding/domain/repositories/journey-boarding.repository';
import { JOURNEY_BOARDING_TOKENS } from '../../../../journey-boarding/application/journey-boarding.tokens';

import { JourneyBoardingJourneyId } from '../../../../journey-boarding/domain/value-objects/journey-boarding-journey-id.vo';
import { JourneyBoardingPublicId } from '../../../../journey-boarding/domain/value-objects/journey-boarding-public-id.vo';
import { JourneyBoardingProviderPublicId } from '../../../../journey-boarding/domain/value-objects/journey-boarding-provider-public-id.vo';
import { JourneyBoardingParticipantPublicId } from '../../../../journey-boarding/domain/value-objects/journey-boarding-participant-public-id.vo';
import { JourneyBoardingMemberPublicId } from '../../../../journey-boarding/domain/value-objects/journey-boarding-member-public-id.vo';
import { JourneyBoardingParticipantRole } from '../../../../journey-boarding/domain/value-objects/journey-boarding-participant-role.vo';
import { JourneyBoardingParticipantStatus } from '../../../../journey-boarding/domain/value-objects/journey-boarding-participant-status.vo';
import { JourneyBoardingStatus } from '../../../../journey-boarding/domain/value-objects/journey-boarding-status.vo';
import { JourneyBoardingEventType } from '../../../../journey-boarding/domain/value-objects/journey-boarding-event-type.vo';

// =============================================================================
// Handler
// =============================================================================

@Injectable()
export class PublishJourneyHandler implements CommandHandler<
  PublishJourneyCommand,
  void
> {
  public constructor(
    @Inject(JOURNEY_TOKENS.REPOSITORY)
    private readonly journeyRepository: JourneyRepository,

    @Inject(JOURNEY_BOARDING_TOKENS.REPOSITORY)
    private readonly journeyBoardingRepository: JourneyBoardingRepository,

    @Inject(COMMERCIAL_COMMISSION_RULE_TOKENS.QUERY_HANDLERS.GET_ACTIVE)
    private readonly getActiveCommissionRuleHandler: GetActiveCommercialCommissionRuleHandler,

    @Inject(EVENT_PUBLISHER)
    private readonly eventPublisher: EventPublisher,

    private readonly unitOfWork: PrismaUnitOfWork,
  ) {}

  // ===========================================================================
  // Execute
  // ===========================================================================

  public async execute(command: PublishJourneyCommand): Promise<void> {
    // -------------------------------------------------------------------------
    // 1. Resolve Active Booking Commission Rule
    // -------------------------------------------------------------------------

    const bookingCommissionType = CommercialCommissionType.create('BOOKING');

    const bookingCommissionRule =
      await this.getActiveCommissionRuleHandler.execute(
        new GetActiveCommercialCommissionRuleQuery(bookingCommissionType),
      );

    // -------------------------------------------------------------------------
    // 2. Establish Publication Timestamp
    // -------------------------------------------------------------------------

    const publishedAt = command.publishedAt ?? new Date();

    if (!bookingCommissionRule.canAssess(publishedAt)) {
      throw new Error(
        'An effective BOOKING commission rule is required to publish a Journey.',
      );
    }

    // -------------------------------------------------------------------------
    // 3. Publish Journey and Initialize Boarding Atomically
    // -------------------------------------------------------------------------

    await this.unitOfWork.execute(async () => {
      // -----------------------------------------------------------------------
      // 3.1 Load Journey Aggregate
      // -----------------------------------------------------------------------

      const journeyPublicId = new JourneyPublicId(command.journeyPublicId);

      const journey =
        await this.journeyRepository.findByPublicId(journeyPublicId);

      if (journey === null) {
        throw new JourneyNotFoundException();
      }

      // -----------------------------------------------------------------------
      // 3.2 Validate Publication Eligibility
      // -----------------------------------------------------------------------
      //
      // JourneyAggregate.publish() returns without changing state when
      // publication is not permitted. Validate before proceeding so that
      // boarding is never initialized for an unpublished Journey.
      //
      // -----------------------------------------------------------------------

      if (!journey.canPublish()) {
        throw new Error(
          `Journey '${command.journeyPublicId}' cannot be published in its current state or configuration.`,
        );
      }

      // -----------------------------------------------------------------------
      // 3.3 Publish Journey
      // -----------------------------------------------------------------------

      journey.publish(command.correlationId, command.causationId, publishedAt);

      // -----------------------------------------------------------------------
      // 3.4 Persist Journey Aggregate
      // -----------------------------------------------------------------------

      await this.journeyRepository.save(journey);

      // -----------------------------------------------------------------------
      // 3.5 Prepare Boarding Identity
      // -----------------------------------------------------------------------

      const boardingPublicId = new JourneyBoardingPublicId();

      const boardingAlreadyExists =
        await this.journeyBoardingRepository.existsByPublicId(boardingPublicId);

      if (boardingAlreadyExists) {
        throw new Error(
          `Journey boarding '${boardingPublicId.value}' already exists.`,
        );
      }

      const boardingJourneyId = JourneyBoardingJourneyId.create(
        journey.id.toString(),
      );

      const boardingProviderPublicId = new JourneyBoardingProviderPublicId(
        journey.providerPublicId.value,
      );

      const providerMemberPublicId = new JourneyBoardingMemberPublicId(
        journey.providerPublicId.value,
      );

      // -----------------------------------------------------------------------
      // 3.6 Create Boarding Entity
      // -----------------------------------------------------------------------

      const boardingEntity = JourneyBoardingEntity.create({
        publicId: boardingPublicId,
        journeyId: boardingJourneyId,
        providerPublicId: boardingProviderPublicId,
        status: JourneyBoardingStatus.notStarted(),
      });

      // -----------------------------------------------------------------------
      // 3.7 Create Boarding Aggregate
      // -----------------------------------------------------------------------

      const boardingAggregate = JourneyBoardingAggregate.create(
        boardingEntity,
        command.correlationId,
        command.causationId,
      );

      // -----------------------------------------------------------------------
      // 3.8 Create Provider Participant
      // -----------------------------------------------------------------------

      const providerParticipant = JourneyBoardingParticipantEntity.create({
        publicId: new JourneyBoardingParticipantPublicId(),
        boardingId: boardingPublicId,
        memberPublicId: providerMemberPublicId,
        role: JourneyBoardingParticipantRole.provider(),
        status: JourneyBoardingParticipantStatus.expected(),
        expectedAt: publishedAt,
      });

      // -----------------------------------------------------------------------
      // 3.9 Register Provider Participant
      // -----------------------------------------------------------------------

      boardingAggregate.addParticipant(providerParticipant);

      // -----------------------------------------------------------------------
      // 3.10 Open Boarding
      // -----------------------------------------------------------------------

      boardingAggregate.open(
        command.correlationId,
        command.causationId,
        publishedAt,
      );

      // -----------------------------------------------------------------------
      // 3.11 Record Boarding Opened History
      // -----------------------------------------------------------------------

      const boardingOpenedEvent = JourneyBoardingEventEntity.create({
        boardingId: boardingPublicId,
        type: JourneyBoardingEventType.boardingOpened(),
        occurredAt: boardingAggregate.boardingStartedAt ?? publishedAt,
      });

      boardingAggregate.addBoardingEvent(boardingOpenedEvent);

      // -----------------------------------------------------------------------
      // 3.12 Board Provider
      // -----------------------------------------------------------------------

      boardingAggregate.boardProvider(
        command.correlationId,
        command.causationId,
        publishedAt,
      );

      // -----------------------------------------------------------------------
      // 3.13 Record Provider Boarded History
      // -----------------------------------------------------------------------

      const providerBoardedEvent = JourneyBoardingEventEntity.create({
        boardingId: boardingPublicId,
        type: JourneyBoardingEventType.providerBoarded(),
        memberPublicId: providerMemberPublicId,
        occurredAt: publishedAt,
      });

      boardingAggregate.addBoardingEvent(providerBoardedEvent);

      // -----------------------------------------------------------------------
      // 3.14 Persist Boarding Aggregate
      // -----------------------------------------------------------------------

      await this.journeyBoardingRepository.save(boardingAggregate);

      // -----------------------------------------------------------------------
      // 3.15 Collect Journey Domain Events
      // -----------------------------------------------------------------------

      const journeyDomainEvents = journey.pullDomainEvents();

      // -----------------------------------------------------------------------
      // 3.16 Collect Journey Boarding Domain Events
      // -----------------------------------------------------------------------

      const boardingDomainEvents = boardingAggregate.pullDomainEvents();

      // -----------------------------------------------------------------------
      // 3.17 Persist Domain Events Through Transactional Outbox
      // -----------------------------------------------------------------------

      const domainEvents = [...journeyDomainEvents, ...boardingDomainEvents];

      if (domainEvents.length > 0) {
        await this.eventPublisher.publishAll(domainEvents);
      }
    });
  }
}

// =============================================================================
// Default Export
// =============================================================================

export default PublishJourneyHandler;
