
// -----------------------------------------------------------------------------
// SisiMove — Journey Booking Snapshot Model
// -----------------------------------------------------------------------------
//
// Frontend representation of the immutable Journey information captured when
// a Journey Booking was created.
//
// This model is intentionally booking-owned. It does not reference or depend
// on the current Journey model because the Journey may change or become
// unavailable after the booking has been created.
//
// The backend JourneyBooking aggregate owns this snapshot.
//
// IMPORTANT:
//
// - Snapshot data is historical and must not be replaced with current Journey
//   information when rendering an existing booking.
// - Coordinates are represented as numbers at the HTTP boundary.
// - Optional vehicle and arrival information follows the API response shape.
// - The frontend must not modify or reconstruct historical snapshot data.
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Supporting Types
// -----------------------------------------------------------------------------

/**
 * Geographic coordinates captured at booking time.
 *
 * Coordinates are represented as numbers at the HTTP boundary.
 * The backend remains responsible for validating the corresponding domain
 * value object.
 */
export interface JourneyBookingCoordinates {
  readonly latitude: number;
  readonly longitude: number;
}

/**
 * Vehicle information captured at booking time.
 *
 * Optional properties reflect information that may not have been available
 * when the booking snapshot was created.
 */
export interface JourneyBookingVehicleSnapshot {
  readonly make?: string;
  readonly model?: string;
  readonly year?: number;
  readonly color?: string;
  readonly registration?: string;
}

// -----------------------------------------------------------------------------
// Model
// -----------------------------------------------------------------------------

/**
 * Journey information preserved as part of a Journey Booking.
 *
 * This is historical booking data. It should remain independent of subsequent
 * changes to the current Journey.
 */
export interface JourneyBookingSnapshot {
  /**
   * Public identity of the booking snapshot.
   */
  readonly publicId: string;

  /**
   * Origin name captured when the booking was created.
   */
  readonly originName: string;

  /**
   * Destination name captured when the booking was created.
   */
  readonly destinationName: string;

  /**
   * Origin coordinates captured when the booking was created.
   */
  readonly originCoordinates: JourneyBookingCoordinates;

  /**
   * Destination coordinates captured when the booking was created.
   */
  readonly destinationCoordinates: JourneyBookingCoordinates;

  /**
   * Scheduled departure captured at booking time.
   *
   * ISO-8601 timestamp returned by the API.
   */
  readonly departureAt: string;

  /**
   * Scheduled arrival captured at booking time.
   *
   * Absent when the API does not provide an arrival time.
   */
  readonly arrivalAt?: string;

  /**
   * IANA timezone captured at booking time.
   *
   * Example: "Africa/Nairobi".
   */
  readonly timezone: string;

  /**
   * Vehicle information captured at booking time.
   *
   * Absent when vehicle information was not available.
   */
  readonly vehicle?: JourneyBookingVehicleSnapshot;

  /**
   * Snapshot creation timestamp.
   *
   * ISO-8601 timestamp returned by the API.
   */
  readonly createdAt: string;

  /**
   * Snapshot last modification timestamp.
   *
   * ISO-8601 timestamp returned by the API.
   */
  readonly updatedAt: string;
}
