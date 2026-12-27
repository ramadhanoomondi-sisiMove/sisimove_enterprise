// -----------------------------------------------------------------------------
// Path: src/domains/journey/application/handlers/journey/get-provider-journey-details.query-handler.ts
// -----------------------------------------------------------------------------
//
// sisiMove — Get Provider Journey Details Query Handler
//
// Retrieves the complete operational details of a Journey belonging to a
// specific provider.
//
// Responsibilities:
// - retrieve the complete Journey aggregate using its public identifier and
//   provider public identifier in one repository query;
// - treat a missing or non-owned Journey as not found;
// - prevent disclosure of another provider's Journey;
// - retrieve all bookings associated with the Journey;
// - retrieve the associated Journey Boarding aggregate;
// - retrieve the associated Journey Completion entity;
// - retrieve the Settlement associated with that Completion;
// - retrieve Messaging Conversations associated with the Journey;
// - retrieve Support Cases associated with the Journey;
// - map all retrieved information into the existing MyJourneyResponse
//   contract.
//
// Cross-domain enrichment:
// - Completion is retrieved using the Journey public identifier;
// - Settlement is retrieved using the Completion public identifier;
// - Settlement remains a separate aggregate;
// - Messaging Conversations are retrieved using the Messaging context's
//   Journey public identifier;
// - Support Cases are retrieved using their Journey reference type and
//   Journey public identifier;
// - absent Completion and Settlement records are represented as null;
// - provider ownership is verified before cross-domain enrichment.
//
// Boarding lifecycle:
// - Journey publication initializes the Boarding aggregate;
// - boarding is opened during Journey publication;
// - the provider is registered and boarded during publication;
// - the Boarding aggregate remains the authoritative source for boarding
//   lifecycle information.
//
// This handler:
// - does NOT access Prisma directly;
// - uses the Journey repository contract for a provider-scoped aggregate lookup;
// - does NOT perform HTTP concerns;
// - does NOT resolve the authenticated identity;
// - does NOT mutate domain aggregates.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// NestJS
// -----------------------------------------------------------------------------

import { Inject, Injectable } from '@nestjs/common';

// -----------------------------------------------------------------------------
// Foundation
// -----------------------------------------------------------------------------

import type { QueryHandler } from '../../../../../foundation/kernel/application/query-handler';

// -----------------------------------------------------------------------------
// Journey Domain
// -----------------------------------------------------------------------------

import { JourneyNotFoundException } from '../../../domain/exceptions/journey-not-found.exception';

import type { JourneyRepository } from '../../../domain/repositories/journey.repository';

import {
  JourneyProviderPublicId,
  JourneyPublicId,
} from '../../../domain/value-objects';

// -----------------------------------------------------------------------------
// Journey Application
// -----------------------------------------------------------------------------

import { JOURNEY_TOKENS } from '../../journey.tokens';

import type { GetProviderJourneyDetailsQuery } from '../../queries/journey/get-provider-journey-details.query';

// -----------------------------------------------------------------------------
// Journey Booking Domain
// -----------------------------------------------------------------------------

import type { JourneyBookingEntity } from '../../../../journey-booking/domain/entities/journey-booking.entity';

import { JourneyPublicId as BookingJourneyPublicId } from '../../../../journey-booking/domain/value-objects/journey-public-id.vo';

// -----------------------------------------------------------------------------
// Journey Booking Application
// -----------------------------------------------------------------------------

import { JOURNEY_BOOKING_TOKENS } from '../../../../journey-booking/application/journey-booking.tokens';

import { FindJourneyBookingsByJourneyQuery } from '../../../../journey-booking/application/queries/find-journey-bookings-by-journey.query';

// -----------------------------------------------------------------------------
// Journey Boarding Domain
// -----------------------------------------------------------------------------

import type { JourneyBoardingAggregate } from '../../../../journey-boarding/domain/aggregates/journey-boarding.aggregate';

import { JourneyBoardingNotFoundException } from '../../../../journey-boarding/domain/exceptions';

// -----------------------------------------------------------------------------
// Journey Boarding Application
// -----------------------------------------------------------------------------

import { JOURNEY_BOARDING_TOKENS } from '../../../../journey-boarding/application/journey-boarding.tokens';

import { GetJourneyBoardingByJourneyQuery } from '../../../../journey-boarding/application/queries/get-journey-boarding-by-journey.query';

// -----------------------------------------------------------------------------
// Journey Completion Domain
// -----------------------------------------------------------------------------

import type { JourneyCompletionEntity } from '../../../../journey-completion/domain/entities/journey-completion.entity';

import type { JourneySettlementEntity } from '../../../../journey-completion/domain/entities/journey-settlement.entity';

// -----------------------------------------------------------------------------
// Journey Completion Application
// -----------------------------------------------------------------------------

import { JOURNEY_COMPLETION_TOKENS } from '../../../../journey-completion/application/journey-completion.tokens';

import { GetJourneyCompletionByJourneyQuery } from '../../../../journey-completion/application/queries/get-journey-completion-by-journey.query';

import { JOURNEY_SETTLEMENT_TOKENS } from '../../../../journey-completion/application/journey-settlement.tokens';

import { GetJourneySettlementByCompletionQuery } from '../../../../journey-completion/application/queries/get-journey-settlement-by-completion.query';

// -----------------------------------------------------------------------------
// Messaging Domain
// -----------------------------------------------------------------------------

import type { MessagingConversationAggregate } from '../../../../messaging/domain/aggregates/messaging-conversation.aggregate';

import { MessagingJourneyPublicId } from '../../../../messaging/domain/value-objects/messaging-journey-public-id.vo';

// -----------------------------------------------------------------------------
// Messaging Application
// -----------------------------------------------------------------------------

import { MESSAGING_TOKENS } from '../../../../messaging/application/messaging.tokens';

import GetMessagingConversationByJourneyQuery from '../../../../messaging/application/queries/get-messaging-conversation-by-journey.query';

// -----------------------------------------------------------------------------
// Support Domain
// -----------------------------------------------------------------------------

import type { SupportCaseAggregate } from '../../../../support/domain/aggregates/support-case.aggregate';

import {
  SupportCaseReferencePublicId,
  SupportCaseReferenceType,
} from '../../../../support/domain/value-objects';

// -----------------------------------------------------------------------------
// Support Application
// -----------------------------------------------------------------------------

import { SUPPORT_TOKENS } from '../../../../support/application/support.tokens';

import { GetSupportCasesByReferenceQuery } from '../../../../support/application/queries/get-support-cases-by-reference.query';

// -----------------------------------------------------------------------------
// Presentation — Journey
// -----------------------------------------------------------------------------

import { MyJourneyMapper } from '../../mappers/my-journey.mapper';

import type { MyJourneyResponse } from '../../responses/my-journey.response';

// -----------------------------------------------------------------------------
// Presentation — Journey Booking
// -----------------------------------------------------------------------------

import { JourneyBookingResponseMapper } from '../../../../journey-booking/presentation/rest/mappers/journey-booking-response.mapper';

// -----------------------------------------------------------------------------
// Presentation — Journey Boarding
// -----------------------------------------------------------------------------

import { JourneyBoardingResponseMapper } from '../../../../journey-boarding/presentation/rest/mappers/journey-boarding-response.mapper';

// -----------------------------------------------------------------------------
// Presentation — Journey Completion
// -----------------------------------------------------------------------------

import { JourneyCompletionResponseMapper } from '../../../../journey-completion/presentation/rest/mappers/journey-completion-response.mapper';

import { JourneySettlementResponseMapper } from '../../../../journey-completion/presentation/rest/mappers/journey-settlement-response.mapper';

// -----------------------------------------------------------------------------
// Presentation — Messaging
// -----------------------------------------------------------------------------

import { MessagingConversationResponseMapper } from '../../../../messaging/presentation/rest/mappers/messaging-conversation.response.mapper';

// -----------------------------------------------------------------------------
// Presentation — Support
// -----------------------------------------------------------------------------

import { SupportCaseResponseMapper } from '../../../../support/presentation/rest/mappers/support-case.response.mapper';

// =============================================================================
// Handler
// =============================================================================

@Injectable()
export class GetProviderJourneyDetailsQueryHandler implements QueryHandler<
  GetProviderJourneyDetailsQuery,
  MyJourneyResponse
> {
  // ===========================================================================
  // Constructor
  // ===========================================================================

  public constructor(
    // -------------------------------------------------------------------------
    // Journey Repository
    // -------------------------------------------------------------------------

    @Inject(JOURNEY_TOKENS.REPOSITORY)
    private readonly journeyRepository: JourneyRepository,

    // -------------------------------------------------------------------------
    // Journey Booking Query Handler
    // -------------------------------------------------------------------------

    @Inject(JOURNEY_BOOKING_TOKENS.QUERY_HANDLERS.FIND_BY_JOURNEY)
    private readonly findJourneyBookingsByJourneyHandler: QueryHandler<
      FindJourneyBookingsByJourneyQuery,
      JourneyBookingEntity[]
    >,

    // -------------------------------------------------------------------------
    // Journey Boarding Query Handler
    // -------------------------------------------------------------------------

    @Inject(JOURNEY_BOARDING_TOKENS.QUERY_HANDLERS.GET_BY_JOURNEY)
    private readonly getJourneyBoardingByJourneyHandler: QueryHandler<
      GetJourneyBoardingByJourneyQuery,
      JourneyBoardingAggregate
    >,

    // -------------------------------------------------------------------------
    // Journey Completion Query Handler
    // -------------------------------------------------------------------------

    @Inject(JOURNEY_COMPLETION_TOKENS.QUERY_HANDLERS.GET_BY_JOURNEY)
    private readonly getJourneyCompletionByJourneyHandler: QueryHandler<
      GetJourneyCompletionByJourneyQuery,
      JourneyCompletionEntity | null
    >,

    // -------------------------------------------------------------------------
    // Journey Settlement Query Handler
    // -------------------------------------------------------------------------

    @Inject(JOURNEY_SETTLEMENT_TOKENS.QUERY_HANDLERS.GET_BY_COMPLETION)
    private readonly getJourneySettlementByCompletionHandler: QueryHandler<
      GetJourneySettlementByCompletionQuery,
      JourneySettlementEntity | null
    >,

    // -------------------------------------------------------------------------
    // Messaging Conversation Query Handler
    // -------------------------------------------------------------------------

    @Inject(
      MESSAGING_TOKENS.QUERY_HANDLERS.GET_MESSAGING_CONVERSATION_BY_JOURNEY,
    )
    private readonly getMessagingConversationByJourneyHandler: QueryHandler<
      GetMessagingConversationByJourneyQuery,
      MessagingConversationAggregate[]
    >,

    // -------------------------------------------------------------------------
    // Support Case Query Handler
    // -------------------------------------------------------------------------

    @Inject(SUPPORT_TOKENS.QUERY_HANDLERS.GET_SUPPORT_CASES_BY_REFERENCE)
    private readonly getSupportCasesByReferenceHandler: QueryHandler<
      GetSupportCasesByReferenceQuery,
      SupportCaseAggregate[]
    >,
  ) {}

  // ===========================================================================
  // Execute
  // ===========================================================================

  public async execute(
    query: GetProviderJourneyDetailsQuery,
  ): Promise<MyJourneyResponse> {
    // -------------------------------------------------------------------------
    // 1. Resolve Journey Provider Public ID
    // -------------------------------------------------------------------------

    const providerPublicId = new JourneyProviderPublicId(
      query.providerPublicId,
    );

    // -------------------------------------------------------------------------
    // 2. Resolve Journey Public ID
    // -------------------------------------------------------------------------

    const journeyPublicId = new JourneyPublicId(query.journeyPublicId);

    // -------------------------------------------------------------------------
    // 3. Retrieve Journey Aggregate
    // -------------------------------------------------------------------------

    // -------------------------------------------------------------------------
    // 3. Retrieve Journey Aggregate
    // -------------------------------------------------------------------------

    console.log('[PROVIDER JOURNEY DETAIL]', {
      requestedJourneyPublicId: journeyPublicId.value,
      authenticatedProviderPublicId: providerPublicId.value,
    });

    const journey =
      await this.journeyRepository.findByPublicIdAndProviderPublicId(
        journeyPublicId,
        providerPublicId,
      );

    // -------------------------------------------------------------------------
    // 4. Verify Journey Existence
    // -------------------------------------------------------------------------

    if (journey === null) {
      throw new JourneyNotFoundException();
    }

    // -------------------------------------------------------------------------
    // 5. Verify Provider Ownership
    // -------------------------------------------------------------------------

    // Authorization is performed before retrieving any related domain data.
    //
    // Returning the same not-found exception prevents callers from
    // distinguishing between a nonexistent Journey and another provider's
    // Journey.

    if (!journey.belongsToProvider(providerPublicId)) {
      throw new JourneyNotFoundException();
    }

    // -------------------------------------------------------------------------
    // 6. Retrieve Journey Bookings
    // -------------------------------------------------------------------------

    const bookingJourneyPublicId = new BookingJourneyPublicId(
      journeyPublicId.value,
    );

    const bookingEntities =
      await this.findJourneyBookingsByJourneyHandler.execute(
        new FindJourneyBookingsByJourneyQuery(bookingJourneyPublicId),
      );

    // -------------------------------------------------------------------------
    // 7. Map Journey Booking Responses
    // -------------------------------------------------------------------------

    const bookingResponses =
      JourneyBookingResponseMapper.fromEntities(bookingEntities);

    // -------------------------------------------------------------------------
    // 8. Retrieve Associated Boarding Aggregate
    // -------------------------------------------------------------------------

    let boarding: JourneyBoardingAggregate | null = null;

    try {
      boarding = await this.getJourneyBoardingByJourneyHandler.execute(
        new GetJourneyBoardingByJourneyQuery(journeyPublicId),
      );
    } catch (error: unknown) {
      // -----------------------------------------------------------------------
      // An unpublished Journey may not yet have a Boarding aggregate.
      //
      // Only the specific not-found exception is treated as an absent
      // Boarding aggregate. All other errors propagate.
      // -----------------------------------------------------------------------

      if (!(error instanceof JourneyBoardingNotFoundException)) {
        throw error;
      }
    }

    // -------------------------------------------------------------------------
    // 9. Map Boarding Response
    // -------------------------------------------------------------------------

    const boardingResponse = boarding
      ? JourneyBoardingResponseMapper.toResponse(
          boarding,
          journeyPublicId.value,
        )
      : null;

    // -------------------------------------------------------------------------
    // 10. Retrieve Journey Completion
    // -------------------------------------------------------------------------

    // Completion is independently retrieved through its owning application
    // query handler.
    //
    // The lookup is scoped by the Journey public identifier.
    //
    // A Journey without a Completion record is a valid state and is
    // represented as null.

    const completionEntity =
      await this.getJourneyCompletionByJourneyHandler.execute(
        new GetJourneyCompletionByJourneyQuery({
          journeyPublicId: journeyPublicId.value,
        }),
      );

    // -------------------------------------------------------------------------
    // 11. Map Journey Completion Response
    // -------------------------------------------------------------------------

    const completionResponse = completionEntity
      ? JourneyCompletionResponseMapper.fromEntity(completionEntity)
      : null;

    // -------------------------------------------------------------------------
    // 12. Retrieve Associated Journey Settlement
    // -------------------------------------------------------------------------

    // Settlement is a separate aggregate.
    //
    // Its lookup is performed only when a Completion exists.
    //
    // The Completion public identifier is used because the Settlement query
    // contract resolves the Settlement through its owning Completion.

    let settlementEntity: JourneySettlementEntity | null = null;

    if (completionEntity !== null) {
      settlementEntity =
        await this.getJourneySettlementByCompletionHandler.execute(
          new GetJourneySettlementByCompletionQuery({
            completionPublicId: completionEntity.publicId.value,
          }),
        );
    }

    // -------------------------------------------------------------------------
    // 13. Map Journey Settlement Response
    // -------------------------------------------------------------------------

    const settlementResponse = settlementEntity
      ? JourneySettlementResponseMapper.fromEntity(settlementEntity)
      : null;

    // -------------------------------------------------------------------------
    // 14. Retrieve Messaging Conversations
    // -------------------------------------------------------------------------

    // Messaging owns its own Journey public identifier value object.
    //
    // Convert the Journey public identifier into the Messaging context's
    // value object before executing the Messaging query.
    //
    // The Messaging query returns complete Conversation aggregates, including
    // their aggregate-owned participants and messages.

    const messagingJourneyPublicId = MessagingJourneyPublicId.create(
      journeyPublicId.value,
    );

    const conversationAggregates =
      await this.getMessagingConversationByJourneyHandler.execute(
        new GetMessagingConversationByJourneyQuery(messagingJourneyPublicId),
      );

    // -------------------------------------------------------------------------
    // 15. Map Messaging Conversation Responses
    // -------------------------------------------------------------------------

    const conversationResponses = conversationAggregates.map((conversation) =>
      MessagingConversationResponseMapper.toResponse(conversation),
    );

    // -------------------------------------------------------------------------
    // 16. Retrieve Support Cases Associated With the Journey
    // -------------------------------------------------------------------------

    // Support represents cross-domain references through its own value objects.
    //
    // The Journey reference type and public identifier are constructed using
    // Support's value-object APIs before executing the Support query.
    //
    // The query retrieves complete Support Case aggregates, preserving their
    // aggregate-owned participants, messages, notes, evidence and resolution.

    const supportReferenceType = SupportCaseReferenceType.create('Journey');

    const supportReferencePublicId = SupportCaseReferencePublicId.create(
      journeyPublicId.value,
    );

    const supportCaseAggregates =
      await this.getSupportCasesByReferenceHandler.execute(
        new GetSupportCasesByReferenceQuery(
          supportReferenceType.value,
          supportReferencePublicId.value,
        ),
      );

    // -------------------------------------------------------------------------
    // 17. Map Support Case Responses
    // -------------------------------------------------------------------------

    const supportCaseResponses = supportCaseAggregates.map((supportCase) =>
      SupportCaseResponseMapper.toResponse(supportCase),
    );

    // -------------------------------------------------------------------------
    // 18. Map Complete Provider Journey Response
    // -------------------------------------------------------------------------

    // The argument order follows the existing MyJourneyMapper.fromAggregate()
    // contract:
    //
    // 1. Journey aggregate
    // 2. Vehicle asset reference
    // 3. Booking responses
    // 4. Boarding response
    // 5. Unread messages count
    // 6. Completion response
    // 7. Settlement response
    // 8. Messaging Conversation responses
    // 9. Support Case responses
    //
    // This handler does not retrieve a provider-specific unread-message count.
    // The existing mapper's default value of zero is therefore retained.
    //
    // Vehicle asset enrichment is also not performed here; the mapper receives
    // null and continues mapping the Journey's own vehicle information.

    return MyJourneyMapper.fromAggregate(
      journey,
      null,
      bookingResponses,
      boardingResponse,
      0,
      completionResponse,
      settlementResponse,
      conversationResponses,
      supportCaseResponses,
    );
  }
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default GetProviderJourneyDetailsQueryHandler;
