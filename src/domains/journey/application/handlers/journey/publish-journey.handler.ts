// src/domains/journey/application/handlers/journey/publish-journey.handler.ts

// -----------------------------------------------------------------------------
// NestJS
// -----------------------------------------------------------------------------

import { Inject, Injectable } from '@nestjs/common';

// -----------------------------------------------------------------------------
// Foundation
// -----------------------------------------------------------------------------

import type { CommandHandler } from '../../../../../foundation/kernel/application/command-handler';

// -----------------------------------------------------------------------------
// Transaction
// -----------------------------------------------------------------------------

import { PrismaUnitOfWork } from '../../../../../infrastructure/persistence/prisma-unit-of-work';

// -----------------------------------------------------------------------------
// Journey — Command
// -----------------------------------------------------------------------------

import type { PublishJourneyCommand } from '../../commands/journey/publish-journey.command';

// -----------------------------------------------------------------------------
// Journey — Domain
// -----------------------------------------------------------------------------

import { JourneyNotFoundException } from '../../../domain/exceptions';

import type { JourneyRepository } from '../../../domain/repositories/journey.repository';

import { JourneyPublicId } from '../../../domain/value-objects/journey-public-id.vo';

import { JOURNEY_TOKENS } from '../../journey.tokens';

// -----------------------------------------------------------------------------
// Commercial — Commission Rule
// -----------------------------------------------------------------------------

import { COMMERCIAL_COMMISSION_RULE_TOKENS } from '../../../../commercial/application/commercial-commission-rule.tokens';

import { GetActiveCommercialCommissionRuleQuery } from '../../../../commercial/application/queries';

import { CommercialCommissionType } from '../../../../commercial/domain/value-objects/commercial-commission-type.vo';

import type { GetActiveCommercialCommissionRuleHandler } from '../../../../commercial/application/query-handlers';

// -----------------------------------------------------------------------------
// Journey Boarding — Aggregate
// -----------------------------------------------------------------------------

import { JourneyBoardingAggregate } from '../../../../journey-boarding/domain/aggregates/journey-boarding.aggregate';

// -----------------------------------------------------------------------------
// Journey Boarding — Entities
// -----------------------------------------------------------------------------

import { JourneyBoardingEntity } from '../../../../journey-boarding/domain/entities/journey-boarding.entity';

import { JourneyBoardingParticipantEntity } from '../../../../journey-boarding/domain/entities/journey-boarding-participant.entity';

import { JourneyBoardingEventEntity } from '../../../../journey-boarding/domain/entities/journey-boarding-event.entity';

// -----------------------------------------------------------------------------
// Journey Boarding — Repository
// -----------------------------------------------------------------------------

import type { JourneyBoardingRepository } from '../../../../journey-boarding/domain/repositories/journey-boarding.repository';

import { JOURNEY_BOARDING_TOKENS } from '../../../../journey-boarding/application/journey-boarding.tokens';

// -----------------------------------------------------------------------------
// Journey Boarding — Value Objects
// -----------------------------------------------------------------------------

import { JourneyBoardingJourneyId } from '../../../../journey-boarding/domain/value-objects/journey-boarding-journey-id.vo';

import { JourneyBoardingPublicId } from '../../../../journey-boarding/domain/value-objects/journey-boarding-public-id.vo';

import { JourneyBoardingProviderPublicId } from '../../../../journey-boarding/domain/value-objects/journey-boarding-provider-public-id.vo';

import { JourneyBoardingParticipantPublicId } from '../../../../journey-boarding/domain/value-objects/journey-boarding-participant-public-id.vo';

import { JourneyBoardingMemberPublicId } from '../../../../journey-boarding/domain/value-objects/journey-boarding-member-public-id.vo';

import { JourneyBoardingParticipantRole } from '../../../../journey-boarding/domain/value-objects/journey-boarding-participant-role.vo';

import { JourneyBoardingParticipantStatus } from '../../../../journey-boarding/domain/value-objects/journey-boarding-participant-status.vo';

import { JourneyBoardingStatus } from '../../../../journey-boarding/domain/value-objects/journey-boarding-status.vo';

import { JourneyBoardingEventType } from '../../../../journey-boarding/domain/value-objects/journey-boarding-event-type.vo';

// -----------------------------------------------------------------------------
// Handler
// -----------------------------------------------------------------------------

/**
 * Publishes a Journey and initializes its physical boarding workflow.
 *
 * Commercial publication requirement:
 *
 * A Journey cannot be published unless an active BOOKING commission rule
 * exists in the Commercial bounded context.
 *
 * The commission rule remains owned by Commercial.
 *
 * This handler does not create a CommercialBookingCommission because no
 * booking exists at publication time.
 *
 * Transactional workflow:
 *
 * 1. Resolve the active BOOKING commission rule.
 * 2. Start the Journey publication transaction.
 * 3. Load the Journey.
 * 4. Publish and persist the Journey.
 * 5. Create the Journey Boarding aggregate.
 * 6. Create and attach the provider participant.
 * 7. Open boarding.
 * 8. Record BOARDING_OPENED history.
 * 9. Board the provider.
 * 10. Record PROVIDER_BOARDED history.
 * 11. Persist the Journey Boarding aggregate.
 *
 * Journey publication and boarding initialization remain atomic.
 */
@Injectable()
export class PublishJourneyHandler implements CommandHandler<
  PublishJourneyCommand,
  void
> {
  // ===========================================================================
  // Constructor
  // ===========================================================================

  public constructor(
    @Inject(JOURNEY_TOKENS.REPOSITORY)
    private readonly journeyRepository: JourneyRepository,

    @Inject(JOURNEY_BOARDING_TOKENS.REPOSITORY)
    private readonly journeyBoardingRepository: JourneyBoardingRepository,

    @Inject(COMMERCIAL_COMMISSION_RULE_TOKENS.QUERY_HANDLERS.GET_ACTIVE)
    private readonly getActiveCommissionRuleHandler: GetActiveCommercialCommissionRuleHandler,

    private readonly unitOfWork: PrismaUnitOfWork,
  ) {}

  // ===========================================================================
  // Execute
  // ===========================================================================

  public async execute(command: PublishJourneyCommand): Promise<void> {
    // -------------------------------------------------------------------------
    // 1. Resolve Active Booking Commission Rule
    // -------------------------------------------------------------------------
    //
    // Resolve this before entering the Journey transaction.
    //
    // Commercial owns the commission policy. Journey only verifies that the
    // required policy is available for publication.
    // -------------------------------------------------------------------------

    const bookingCommissionType = CommercialCommissionType.create('BOOKING');

    const bookingCommissionRule =
      await this.getActiveCommissionRuleHandler.execute(
        new GetActiveCommercialCommissionRuleQuery(bookingCommissionType),
      );

    // Explicitly validate the rule at the publication timestamp.
    //
    // The active-rule query already resolves an active and effective rule,
    // but this check protects the publication boundary as well.

    const publishedAt = command.publishedAt ?? new Date();

    if (!bookingCommissionRule.canAssess(publishedAt)) {
      throw new Error(
        'An effective BOOKING commission rule is required to publish a Journey.',
      );
    }

    // -------------------------------------------------------------------------
    // 2. Publish Journey and Initialize Boarding Atomically
    // -------------------------------------------------------------------------

    await this.unitOfWork.execute(async () => {
      // -----------------------------------------------------------------------
      // 2.1 Load Journey
      // -----------------------------------------------------------------------

      const journeyPublicId = new JourneyPublicId(command.journeyPublicId);

      const journey =
        await this.journeyRepository.findByPublicId(journeyPublicId);

      if (journey === null) {
        throw new JourneyNotFoundException();
      }

      // -----------------------------------------------------------------------
      // 2.2 Publish Journey
      // -----------------------------------------------------------------------

      journey.publish(command.correlationId, command.causationId, publishedAt);

      await this.journeyRepository.save(journey);

      // -----------------------------------------------------------------------
      // 2.3 Prepare Boarding Identity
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
      // 2.4 Create Boarding Entity and Aggregate
      // -----------------------------------------------------------------------

      const boardingEntity = JourneyBoardingEntity.create({
        publicId: boardingPublicId,
        journeyId: boardingJourneyId,
        providerPublicId: boardingProviderPublicId,
        status: JourneyBoardingStatus.notStarted(),
      });

      const boardingAggregate = JourneyBoardingAggregate.create(
        boardingEntity,
        command.correlationId,
        command.causationId,
      );

      // -----------------------------------------------------------------------
      // 2.5 Create Provider Participant
      // -----------------------------------------------------------------------

      const providerParticipant = JourneyBoardingParticipantEntity.create({
        publicId: new JourneyBoardingParticipantPublicId(),
        boardingId: boardingPublicId,
        memberPublicId: providerMemberPublicId,
        role: JourneyBoardingParticipantRole.provider(),
        status: JourneyBoardingParticipantStatus.expected(),
        expectedAt: publishedAt,
      });

      boardingAggregate.addParticipant(providerParticipant);

      // -----------------------------------------------------------------------
      // 2.6 Open Boarding
      // -----------------------------------------------------------------------

      boardingAggregate.open(
        command.correlationId,
        command.causationId,
        publishedAt,
      );

      // -----------------------------------------------------------------------
      // 2.7 Record Boarding Opened
      // -----------------------------------------------------------------------

      const boardingOpenedEvent = JourneyBoardingEventEntity.create({
        boardingId: boardingPublicId,
        type: JourneyBoardingEventType.boardingOpened(),
        occurredAt: boardingAggregate.boardingStartedAt ?? publishedAt,
      });

      boardingAggregate.addBoardingEvent(boardingOpenedEvent);

      // -----------------------------------------------------------------------
      // 2.8 Board Provider
      // -----------------------------------------------------------------------

      boardingAggregate.boardProvider(
        command.correlationId,
        command.causationId,
        publishedAt,
      );

      // -----------------------------------------------------------------------
      // 2.9 Record Provider Boarded
      // -----------------------------------------------------------------------

      const providerBoardedEvent = JourneyBoardingEventEntity.create({
        boardingId: boardingPublicId,
        type: JourneyBoardingEventType.providerBoarded(),
        memberPublicId: providerMemberPublicId,
        occurredAt: publishedAt,
      });

      boardingAggregate.addBoardingEvent(providerBoardedEvent);

      // -----------------------------------------------------------------------
      // 2.10 Persist Boarding Aggregate
      // -----------------------------------------------------------------------

      await this.journeyBoardingRepository.save(boardingAggregate);
    });
  }
}
