// src/domains/journey-booking/presentation/http/dto/request/create-journey-booking-payment.dto.ts

// -----------------------------------------------------------------------------
// sisiMove — Journey Booking: Create Payment Request DTO
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// NestJS / Swagger
// -----------------------------------------------------------------------------

import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

// -----------------------------------------------------------------------------
// Validation
// -----------------------------------------------------------------------------

import {
  IsIn,
  IsInt,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator';

// -----------------------------------------------------------------------------
// Domain Constants
// -----------------------------------------------------------------------------

import { JOURNEY_BOOKING_PAYMENT_STATUSES } from '../../../../domain/value-objects';

// -----------------------------------------------------------------------------
// DTO
// -----------------------------------------------------------------------------

/**
 * HTTP request DTO for creating a Journey Booking Payment.
 *
 * Presentation-layer responsibilities:
 * - Validate incoming transport data.
 * - Expose primitive request properties.
 * - Preserve the HTTP contract independently of domain entities.
 *
 * The controller/application mapping boundary converts these primitives
 * into their corresponding domain value objects:
 *
 * - status              → JourneyBookingPaymentStatus
 * - amount              → JourneyBookingPaymentAmount
 * - currency            → JourneyBookingCurrency
 * - transactionPublicId → JourneyBookingTransactionPublicId
 *
 * Payment amounts must be non-negative integers, matching the invariant
 * enforced by JourneyBookingPaymentAmount.
 *
 * Transaction references remain optional because a payment may be created
 * before an external transaction has been initiated or confirmed.
 */
export class CreateJourneyBookingPaymentDto {
  // ===========================================================================
  // Payment Status
  // ===========================================================================

  /**
   * Initial status of the payment.
   *
   * New payment records will normally begin in PENDING state.
   * Accepted values are restricted to domain-supported payment statuses.
   */
  @ApiProperty({
    description: 'Initial status of the Journey Booking payment.',
    example: 'PENDING',
    enum: JOURNEY_BOOKING_PAYMENT_STATUSES,
    default: 'PENDING',
  })
  @IsString()
  @IsIn(JOURNEY_BOOKING_PAYMENT_STATUSES)
  status!: string;

  // ===========================================================================
  // Payment Amount
  // ===========================================================================

  /**
   * Payment amount represented as a non-negative integer.
   *
   * Decimal values are rejected at the HTTP boundary to ensure consistency
   * with JourneyBookingPaymentAmount.
   *
   * The currency's amount representation must remain consistent throughout
   * the booking and payment workflows.
   */
  @ApiProperty({
    description: 'Payment amount represented as a non-negative integer.',
    example: 3000,
    minimum: 0,
    type: Number,
  })
  @IsNumber()
  @IsInt()
  @Min(0)
  amount!: number;

  // ===========================================================================
  // Currency
  // ===========================================================================

  /**
   * ISO 4217 currency code associated with the payment.
   */
  @ApiProperty({
    description: 'Three-character ISO 4217 currency code.',
    example: 'KES',
    minLength: 3,
    maxLength: 3,
  })
  @IsString()
  @MinLength(3)
  @MaxLength(3)
  currency!: string;

  // ===========================================================================
  // External Transaction Reference
  // ===========================================================================

  /**
   * Optional external transaction reference.
   *
   * May be omitted when the payment is initially created and no external
   * payment transaction has yet been associated with it.
   */
  @ApiPropertyOptional({
    description:
      'Optional external transaction reference associated with the payment.',
    example: 'TXN-01J8XYZ123',
    minLength: 1,
    maxLength: 200,
  })
  @IsOptional()
  @IsString()
  @MinLength(1)
  @MaxLength(200)
  transactionPublicId?: string;

  // ===========================================================================
  // Correlation
  // ===========================================================================

  /**
   * Optional correlation identifier for tracing the request across
   * application workflows and distributed operations.
   */
  @ApiPropertyOptional({
    description:
      'Correlation identifier used to trace the originating request across application workflows.',
    example: 'corr-01J8XYZ789',
    minLength: 1,
    maxLength: 200,
  })
  @IsOptional()
  @IsString()
  @MinLength(1)
  @MaxLength(200)
  correlationId?: string;

  // ===========================================================================
  // Causation
  // ===========================================================================

  /**
   * Optional identifier of the command, event, or operation that caused
   * this payment creation request.
   */
  @ApiPropertyOptional({
    description:
      'Identifier of the command, event, or operation that caused this request.',
    example: 'cmd-01J8XYZABC',
    minLength: 1,
    maxLength: 200,
  })
  @IsOptional()
  @IsString()
  @MinLength(1)
  @MaxLength(200)
  causationId?: string;
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default CreateJourneyBookingPaymentDto;
