// -----------------------------------------------------------------------------
// sisiMove — Get Public Journeys Query Handler
// -----------------------------------------------------------------------------

import { Inject, Injectable } from '@nestjs/common';

// -----------------------------------------------------------------------------
// Foundation
// -----------------------------------------------------------------------------

import type { QueryHandler } from '../../../../../foundation/kernel/application/query-handler';

// -----------------------------------------------------------------------------
// Query
// -----------------------------------------------------------------------------

import type { GetPublicJourneysQuery } from '../../queries/journey/get-public-journeys.query';

// -----------------------------------------------------------------------------
// Journey Domain
// -----------------------------------------------------------------------------

import type { JourneyEntity } from '../../../domain/entities/journey.entity';

import type { JourneyRepository } from '../../../domain/repositories/journey.repository';

import { JourneyPublicId } from '../../../domain/value-objects/journey-public-id.vo';

// -----------------------------------------------------------------------------
// Journey Application
// -----------------------------------------------------------------------------

import { JOURNEY_TOKENS } from '../../journey.tokens';

import {
  PublicJourneyMapper,
  type PublicJourneyProjection,
} from '../../mappers/public-journey.mapper';

// -----------------------------------------------------------------------------
// Commercial
// -----------------------------------------------------------------------------

import { COMMERCIAL_COMMISSION_RULE_TOKENS } from '../../../../commercial/application/commercial-commission-rule.tokens';

import { GetActiveCommercialCommissionRuleQuery } from '../../../../commercial/application/queries/get-active-commercial-commission-rule.query';

import type { CommercialCommissionRuleAggregate } from '../../../../commercial/domain/aggregates/commercial-commission-rule.aggregate';

import { CommercialCommissionType } from '../../../../commercial/domain/value-objects/commercial-commission-type.vo';

// -----------------------------------------------------------------------------
// Assets
// -----------------------------------------------------------------------------

import { AssetPublicId } from '../../../../assets/domain/value-objects';

import {
  GetPublicAssetReferenceQuery,
  type PublicAssetReference,
} from '../../../../assets/application/queries/get-public-asset-reference.query';

import { ASSET_TOKENS } from '../../../../assets/application/asset.tokens';

// -----------------------------------------------------------------------------
// Social — Traveller Profile
// -----------------------------------------------------------------------------

import { GetPublicTravellerByMemberQuery } from '../../../../social/application/queries/get-public-traveller-by-member.query';

import type { PublicTravellerProfileResponse } from '../../../../social/application/query-handlers/get-public-traveller-by-member.query-handler';

import { TRAVELLER_PROFILE_TOKENS } from '../../../../social/application/traveller-profile.tokens';

import { MemberPublicId } from '../../../../social/domain/value-objects/member-public-id.vo';

// -----------------------------------------------------------------------------
// Trust
// -----------------------------------------------------------------------------

import { GetPublicTrustProfileByMemberQuery } from '../../../../trust/application/queries/trust-profile/get-public-trust-profile-by-member.query';

import type { PublicTrustProfile } from '../../../../trust/application/query-handlers/trust-profile/get-public-trust-profile-by-member.query-handler';

import { TRUST_PROFILE_TOKENS } from '../../../../trust/application/trust-profile.tokens';

// =============================================================================
// Public Traveller
// =============================================================================

/**
 * Public Traveller representation enriched with its resolved public avatar.
 *
 * Social owns the Traveller profile and its opaque avatar Asset reference.
 * Assets owns public Asset resolution and delivery.
 *
 * Journey application composition joins these independent read models.
 */
export interface PublicJourneyTraveller extends Omit<
  PublicTravellerProfileResponse,
  'avatar'
> {
  readonly avatar: PublicAssetReference | null;
}

// =============================================================================
// Public Provider
// =============================================================================

export interface PublicJourneyProvider {
  readonly traveller: PublicJourneyTraveller;
  readonly trust: PublicTrustProfile;
}

// =============================================================================
// Booking Commission Preview
// =============================================================================

/**
 * Indicative booking commission displayed in the public marketplace.
 *
 * This is a pricing preview, not a persisted Commercial commission
 * assessment. The authoritative assessment is created during booking.
 */
export interface PublicJourneyBookingCommission {
  readonly commissionRulePublicId: string;
  readonly percentage: string;
  readonly amount: number;
  readonly totalAmount: number;
  readonly currency: string;
}

// =============================================================================
// Public Journey Response
// =============================================================================

/**
 * Canonical public Journey marketplace response.
 *
 * The public response is composed from independent bounded-context
 * read models. JourneyEntity itself is never exposed.
 */
export interface PublicJourneyResponse extends PublicJourneyProjection {
  readonly provider: PublicJourneyProvider;
  readonly bookingCommission: PublicJourneyBookingCommission;
}

// =============================================================================
// Public Journey Repository Filters
// =============================================================================

interface PublicJourneyRepositoryFilters {
  readonly from?: string;
  readonly to?: string;
  readonly date?: string;
  readonly minPrice?: number;
  readonly maxPrice?: number;
}

// =============================================================================
// Handler
// =============================================================================

@Injectable()
export class GetPublicJourneysQueryHandler implements QueryHandler<
  GetPublicJourneysQuery,
  readonly PublicJourneyResponse[]
> {
  public constructor(
    @Inject(JOURNEY_TOKENS.REPOSITORY)
    private readonly repository: JourneyRepository,

    @Inject(
      TRAVELLER_PROFILE_TOKENS.QUERY_HANDLERS.GET_PUBLIC_BY_MEMBER_PUBLIC_ID,
    )
    private readonly getPublicTravellerByMemberHandler: QueryHandler<
      GetPublicTravellerByMemberQuery,
      PublicTravellerProfileResponse
    >,

    @Inject(TRUST_PROFILE_TOKENS.QUERY_HANDLERS.GET_PUBLIC_BY_MEMBER_PUBLIC_ID)
    private readonly getPublicTrustProfileByMemberHandler: QueryHandler<
      GetPublicTrustProfileByMemberQuery,
      PublicTrustProfile
    >,

    @Inject(ASSET_TOKENS.QUERY_HANDLERS.GET_PUBLIC_ASSET_REFERENCE)
    private readonly getPublicAssetReferenceHandler: QueryHandler<
      GetPublicAssetReferenceQuery,
      PublicAssetReference
    >,

    @Inject(COMMERCIAL_COMMISSION_RULE_TOKENS.QUERY_HANDLERS.GET_ACTIVE)
    private readonly getActiveCommercialCommissionRuleHandler: QueryHandler<
      GetActiveCommercialCommissionRuleQuery,
      CommercialCommissionRuleAggregate
    >,
  ) {}

  // ===========================================================================
  // Execute
  // ===========================================================================

  public async execute(
    query: GetPublicJourneysQuery,
  ): Promise<readonly PublicJourneyResponse[]> {
    const journeys = await this.findPublicJourneys(query);

    if (journeys.length === 0) {
      return [];
    }

    // -------------------------------------------------------------------------
    // Resolve Commercial Booking Rule Once
    // -------------------------------------------------------------------------

    // All Journeys in this response use the currently active BOOKING rule.
    // No commission assessment is created or persisted here.

    const bookingCommissionRule =
      await this.getActiveCommercialCommissionRuleHandler.execute(
        new GetActiveCommercialCommissionRuleQuery(
          CommercialCommissionType.create('BOOKING'),
        ),
      );

    return Promise.all(
      journeys.map((journey) =>
        this.composePublicJourney(journey, bookingCommissionRule),
      ),
    );
  }

  // ===========================================================================
  // Journey Retrieval
  // ===========================================================================

  private async findPublicJourneys(
    query: GetPublicJourneysQuery,
  ): Promise<readonly JourneyEntity[]> {
    // -------------------------------------------------------------------------
    // Public Journey Detail
    // -------------------------------------------------------------------------

    if (query.publicId !== undefined) {
      const journey = await this.repository.findPublicJourneyByPublicId(
        new JourneyPublicId(query.publicId),
      );

      return journey === null ? [] : [journey];
    }

    // -------------------------------------------------------------------------
    // Public Journey Collection
    // -------------------------------------------------------------------------

    const filters: PublicJourneyRepositoryFilters = {
      ...(query.from !== undefined ? { from: query.from } : {}),
      ...(query.to !== undefined ? { to: query.to } : {}),
      ...(query.date !== undefined ? { date: query.date } : {}),
      ...(query.minPrice !== undefined ? { minPrice: query.minPrice } : {}),
      ...(query.maxPrice !== undefined ? { maxPrice: query.maxPrice } : {}),
    };

    return this.repository.findPublicJourneys(filters);
  }

  // ===========================================================================
  // Public Journey Composition
  // ===========================================================================

  private async composePublicJourney(
    journey: JourneyEntity,
    bookingCommissionRule: CommercialCommissionRuleAggregate,
  ): Promise<PublicJourneyResponse> {
    const providerPublicId = journey.providerPublicId.value;

    const memberPublicId = new MemberPublicId(providerPublicId);

    const publicJourney = PublicJourneyMapper.fromEntity(journey);

    const [traveller, trust, vehicleAsset] = await Promise.all([
      // -----------------------------------------------------------------------
      // Traveller and Avatar Asset
      // -----------------------------------------------------------------------

      this.resolvePublicTraveller(memberPublicId),

      // -----------------------------------------------------------------------
      // Trust
      // -----------------------------------------------------------------------

      this.getPublicTrustProfileByMemberHandler.execute(
        new GetPublicTrustProfileByMemberQuery(memberPublicId.value),
      ),

      // -----------------------------------------------------------------------
      // Vehicle Asset
      // -----------------------------------------------------------------------

      this.resolvePublicAssetReference(publicJourney.vehicle.assetPublicId),
    ]);

    return {
      ...publicJourney,

      // -----------------------------------------------------------------------
      // Vehicle
      // -----------------------------------------------------------------------

      vehicle: {
        ...publicJourney.vehicle,
        asset: vehicleAsset,
      },

      // -----------------------------------------------------------------------
      // Provider
      // -----------------------------------------------------------------------

      provider: {
        traveller,
        trust,
      },

      // -----------------------------------------------------------------------
      // Booking Commission Preview
      // -----------------------------------------------------------------------

      bookingCommission: this.calculateBookingCommissionPreview(
        publicJourney,
        bookingCommissionRule,
      ),
    };
  }

  // ===========================================================================
  // Public Traveller Composition
  // ===========================================================================

  /**
   * Retrieves the public Traveller profile and resolves its optional avatar
   * Asset reference.
   *
   * Social supplies the Asset public identifier.
   * Assets validates public availability and resolves the delivery URL.
   *
   * The Social aggregate and its persistence representation remain unchanged.
   */
  private async resolvePublicTraveller(
    memberPublicId: MemberPublicId,
  ): Promise<PublicJourneyTraveller> {
    const traveller = await this.getPublicTravellerByMemberHandler.execute(
      new GetPublicTravellerByMemberQuery(memberPublicId),
    );

    const avatar = await this.resolvePublicAssetReference(
      traveller.avatar?.publicId ?? null,
    );

    return {
      ...traveller,
      avatar,
    };
  }

  // ===========================================================================
  // Public Asset Reference Resolution
  // ===========================================================================

  /**
   * Resolves an Asset public identifier into a consumer-facing public
   * reference.
   *
   * Returns null only when no Asset public identifier was supplied.
   *
   * Asset existence, usability, visibility and URL delivery remain the
   * responsibility of the Assets application handler.
   */
  private async resolvePublicAssetReference(
    assetPublicId: string | null,
  ): Promise<PublicAssetReference | null> {
    if (assetPublicId === null) {
      return null;
    }

    return this.getPublicAssetReferenceHandler.execute(
      new GetPublicAssetReferenceQuery(new AssetPublicId(assetPublicId)),
    );
  }

  // ===========================================================================
  // Booking Commission Preview
  // ===========================================================================

  /**
   * Calculates the indicative booking commission using the active Commercial
   * BOOKING rule.
   *
   * This method does not create or persist a CommercialBookingCommission.
   * The actual assessment remains part of the booking workflow.
   */
  private calculateBookingCommissionPreview(
    journey: PublicJourneyProjection,
    rule: CommercialCommissionRuleAggregate,
  ): PublicJourneyBookingCommission {
    const baseAmount = journey.pricing.amount;

    const percentage = rule.percentage.value;

    const percentageNumber = Number(percentage);

    if (!Number.isFinite(baseAmount) || baseAmount < 0) {
      throw new Error(
        `Invalid Journey base pricing amount for Journey "${journey.publicId}".`,
      );
    }

    if (
      !Number.isFinite(percentageNumber) ||
      percentageNumber < 0 ||
      percentageNumber > 100
    ) {
      throw new Error(
        `Invalid active Commercial BOOKING commission percentage: ${percentage.toString()}.`,
      );
    }

    const commissionAmount = this.roundMoney(
      baseAmount * (percentageNumber / 100),
    );

    const totalAmount = this.roundMoney(baseAmount + commissionAmount);

    return {
      commissionRulePublicId: rule.publicId.value,
      percentage: percentage.toString(),
      amount: commissionAmount,
      totalAmount,
      currency: journey.pricing.currency,
    };
  }

  // ===========================================================================
  // Monetary Rounding
  // ===========================================================================

  private roundMoney(amount: number): number {
    return Math.round((amount + Number.EPSILON) * 100) / 100;
  }
}
