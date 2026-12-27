// -----------------------------------------------------------------------------
// Path: src/features/provider/journey-management/mappers/provider-journey-booking.mapper.ts
// -----------------------------------------------------------------------------
//
// sisiMove — Provider Journey Booking Mapper
//
// Responsibilities:
// - map JourneyBooking REST responses into frontend booking models;
// - normalize serialized dates;
// - preserve optional components as undefined;
// - map snapshot, pricing, payment, and cancellation independently;
// - support single booking and collection mapping.
//
// Architectural rules:
// - journeyPublicId always identifies the parent Journey;
// - publicId identifies the Booking aggregate;
// - no internal database IDs are exposed;
// - no API calls, authorization, or domain mutations.
//
// -----------------------------------------------------------------------------

import type {
  ProviderJourneyBooking,
  ProviderJourneyBookingSnapshot,
  ProviderJourneyBookingPricing,
  ProviderJourneyBookingPayment,
  ProviderJourneyBookingCancellation,
} from '../models/provider-journey-booking.model';

// =============================================================================
// REST Response Contracts
// =============================================================================

type DateValue = Date | string;

interface JourneyBookingResponse {
  publicId: string;
  journeyPublicId: string;
  passengerPublicId: string;

  status: string;
  seats: number;

  confirmedAt: DateValue | undefined;
  cancelledAt: DateValue | undefined;
  completedAt: DateValue | undefined;
  expiredAt: DateValue | undefined;

  version: number;

  snapshot: JourneyBookingSnapshotResponse | undefined;
  pricing: JourneyBookingPricingResponse | undefined;
  payment: JourneyBookingPaymentResponse | undefined;
  cancellation: JourneyBookingCancellationResponse | undefined;

  createdAt: DateValue;
  updatedAt: DateValue;
}

interface JourneyBookingSnapshotResponse {
  publicId: string;

  originName: string;
  destinationName: string;

  originCoordinates: {
    latitude: number;
    longitude: number;
  };

  destinationCoordinates: {
    latitude: number;
    longitude: number;
  };

  departureAt: DateValue;
  arrivalAt: DateValue | undefined;

  timezone: string;

  vehicleMake: string | undefined;
  vehicleModel: string | undefined;
  vehicleYear: number | undefined;
  vehicleColor: string | undefined;
  vehicleRegistration: string | undefined;

  createdAt: DateValue;
  updatedAt: DateValue;
}

interface JourneyBookingPricingResponse {
  publicId: string;

  pricePerSeat: number;
  seats: number;
  subtotal: number;
  discountAmount: number;
  adjustmentAmount: number;
  totalAmount: number;
  currency: string;

  createdAt: DateValue;
  updatedAt: DateValue;
}

interface JourneyBookingPaymentResponse {
  publicId: string;

  status: string;
  amount: number;
  currency: string;

  transactionPublicId: string | undefined;

  authorizedAt: DateValue | undefined;
  capturedAt: DateValue | undefined;
  failedAt: DateValue | undefined;
  refundedAt: DateValue | undefined;

  failureReason: string | undefined;

  createdAt: DateValue;
  updatedAt: DateValue;
}

interface JourneyBookingCancellationResponse {
  publicId: string;

  reason: string;

  cancelledByPublicId: string | undefined;
  reasonDescription: string | undefined;

  cancelledAt: DateValue;

  createdAt: DateValue;
  updatedAt: DateValue;
}

// =============================================================================
// Date Utilities
// =============================================================================

function toDate(value: DateValue): Date {
  return value instanceof Date ? value : new Date(value);
}

function toOptionalDate(
  value: DateValue | undefined,
): Date | undefined {
  return value === undefined ? undefined : toDate(value);
}

// =============================================================================
// Snapshot Mapper
// =============================================================================

function mapSnapshot(
  response: JourneyBookingSnapshotResponse,
): ProviderJourneyBookingSnapshot {
  return {
    publicId: response.publicId,

    originName: response.originName,
    destinationName: response.destinationName,

    originCoordinates: {
      latitude: response.originCoordinates.latitude,
      longitude: response.originCoordinates.longitude,
    },

    destinationCoordinates: {
      latitude: response.destinationCoordinates.latitude,
      longitude: response.destinationCoordinates.longitude,
    },

    departureAt: toDate(response.departureAt),
    arrivalAt: toOptionalDate(response.arrivalAt),

    timezone: response.timezone,

    vehicleMake: response.vehicleMake,
    vehicleModel: response.vehicleModel,
    vehicleYear: response.vehicleYear,
    vehicleColor: response.vehicleColor,
    vehicleRegistration: response.vehicleRegistration,

    createdAt: toDate(response.createdAt),
    updatedAt: toDate(response.updatedAt),
  };
}

// =============================================================================
// Pricing Mapper
// =============================================================================

function mapPricing(
  response: JourneyBookingPricingResponse,
): ProviderJourneyBookingPricing {
  return {
    publicId: response.publicId,

    pricePerSeat: response.pricePerSeat,
    seats: response.seats,
    subtotal: response.subtotal,
    discountAmount: response.discountAmount,
    adjustmentAmount: response.adjustmentAmount,
    totalAmount: response.totalAmount,
    currency: response.currency,

    createdAt: toDate(response.createdAt),
    updatedAt: toDate(response.updatedAt),
  };
}

// =============================================================================
// Payment Mapper
// =============================================================================

function mapPayment(
  response: JourneyBookingPaymentResponse,
): ProviderJourneyBookingPayment {
  return {
    publicId: response.publicId,

    status: response.status,
    amount: response.amount,
    currency: response.currency,

    transactionPublicId: response.transactionPublicId,

    authorizedAt: toOptionalDate(response.authorizedAt),
    capturedAt: toOptionalDate(response.capturedAt),
    failedAt: toOptionalDate(response.failedAt),
    refundedAt: toOptionalDate(response.refundedAt),

    failureReason: response.failureReason,

    createdAt: toDate(response.createdAt),
    updatedAt: toDate(response.updatedAt),
  };
}

// =============================================================================
// Cancellation Mapper
// =============================================================================

function mapCancellation(
  response: JourneyBookingCancellationResponse,
): ProviderJourneyBookingCancellation {
  return {
    publicId: response.publicId,

    reason: response.reason,

    cancelledByPublicId: response.cancelledByPublicId,
    reasonDescription: response.reasonDescription,

    cancelledAt: toDate(response.cancelledAt),

    createdAt: toDate(response.createdAt),
    updatedAt: toDate(response.updatedAt),
  };
}

// =============================================================================
// Provider Journey Booking Mapper
// =============================================================================

export class ProviderJourneyBookingMapper {
  // ===========================================================================
  // Single Response
  // ===========================================================================

  static fromResponse(
    response: JourneyBookingResponse,
  ): ProviderJourneyBooking {
    return {
      publicId: response.publicId,
      journeyPublicId: response.journeyPublicId,
      passengerPublicId: response.passengerPublicId,

      status: response.status,
      seats: response.seats,

      confirmedAt: toOptionalDate(response.confirmedAt),
      cancelledAt: toOptionalDate(response.cancelledAt),
      completedAt: toOptionalDate(response.completedAt),
      expiredAt: toOptionalDate(response.expiredAt),

      version: response.version,

      snapshot:
        response.snapshot === undefined
          ? undefined
          : mapSnapshot(response.snapshot),

      pricing:
        response.pricing === undefined
          ? undefined
          : mapPricing(response.pricing),

      payment:
        response.payment === undefined
          ? undefined
          : mapPayment(response.payment),

      cancellation:
        response.cancellation === undefined
          ? undefined
          : mapCancellation(response.cancellation),

      createdAt: toDate(response.createdAt),
      updatedAt: toDate(response.updatedAt),
    };
  }

  // ===========================================================================
  // Collection
  // ===========================================================================

  static fromResponses(
    responses: readonly JourneyBookingResponse[],
  ): ProviderJourneyBooking[] {
    return responses.map((response) => this.fromResponse(response));
  }
}