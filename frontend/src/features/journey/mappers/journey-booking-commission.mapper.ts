
// -----------------------------------------------------------------------------
// sisiMove — Journey Booking Commission Mapper
// -----------------------------------------------------------------------------
//
// Maps the public booking commission preview into the Journey HTTP response.
//
// This mapper translates the active Commercial booking commission rule's
// public response data into a Journey-owned presentation contract.
//
// Responsibilities:
// - map the Commercial commission rule public identifier;
// - preserve the commission percentage;
// - calculate the estimated commission amount;
// - calculate the indicative total payable;
// - expose the currency.
//
// Boundary rules:
// - this mapper does not create a CommercialBookingCommission;
// - this mapper does not persist commission assessments;
// - this mapper does not own or modify Commercial commission rules;
// - actual commission assessment remains the responsibility of the
//   Commercial domain during booking creation.
//
// Amount calculation:
//     commission = baseAmount × (percentage / 100)
//     totalAmount = baseAmount + commission
//
// Monetary values are rounded to two decimal places.
//
// -----------------------------------------------------------------------------

import type { JourneyBookingCommission } from "../models/journey-booking-commission";

// -----------------------------------------------------------------------------
// Response
// -----------------------------------------------------------------------------

export interface JourneyBookingCommissionResponse {
  readonly commissionRulePublicId: string;
  readonly percentage: string;
  readonly amount: number;
  readonly totalAmount: number;
  readonly currency: string;
}

// -----------------------------------------------------------------------------
// Mapper
// -----------------------------------------------------------------------------

export class JourneyBookingCommissionMapper {
  // ---------------------------------------------------------------------------
  // To Response
  // ---------------------------------------------------------------------------

  /**
   * Maps the active Commercial BOOKING commission rule into a public
   * Journey booking commission preview.
   *
   * The caller supplies the rule's public identifier and percentage.
   * This keeps the mapper independent of Commercial domain entities.
   *
   * @param commissionRulePublicId Active Commercial commission rule public ID.
   * @param percentage Active booking commission percentage.
   * @param baseAmount Journey price before booking commission.
   * @param currency ISO 4217 currency code.
   */
  public static toResponse(
    commissionRulePublicId: string,
    percentage: string,
    baseAmount: number,
    currency: string,
  ): JourneyBookingCommissionResponse {
    if (!commissionRulePublicId.trim()) {
      throw new RangeError(
        "Commercial commission rule public identifier is required.",
      );
    }

    if (!currency.trim()) {
      throw new RangeError(
        "Journey booking commission currency is required.",
      );
    }

    if (!Number.isFinite(baseAmount) || baseAmount < 0) {
      throw new RangeError(
        "Journey booking commission base amount must be a valid non-negative number.",
      );
    }

    const commissionPercentage = Number(percentage);

    if (
      !percentage.trim() ||
      !Number.isFinite(commissionPercentage) ||
      commissionPercentage < 0 ||
      commissionPercentage > 100
    ) {
      throw new RangeError(
        "Commercial booking commission percentage must be between 0 and 100.",
      );
    }

    const amount = this.roundMoney(
      baseAmount * (commissionPercentage / 100),
    );

    const totalAmount = this.roundMoney(baseAmount + amount);

    return {
      commissionRulePublicId,
      percentage,
      amount,
      totalAmount,
      currency,
    };
  }

  // ---------------------------------------------------------------------------
  // To Model
  // ---------------------------------------------------------------------------

  /**
   * Maps the HTTP response into the frontend Journey model.
   */
  public static toModel(
    response: JourneyBookingCommissionResponse,
  ): JourneyBookingCommission {
    return {
      commissionRulePublicId: response.commissionRulePublicId,
      percentage: response.percentage,
      amount: response.amount,
      totalAmount: response.totalAmount,
      currency: response.currency,
    };
  }

  // ---------------------------------------------------------------------------
  // Monetary Precision
  // ---------------------------------------------------------------------------

  /**
   * Rounds a monetary value to two decimal places.
   */
  private static roundMoney(value: number): number {
    return Math.round((value + Number.EPSILON) * 100) / 100;
  }
}
