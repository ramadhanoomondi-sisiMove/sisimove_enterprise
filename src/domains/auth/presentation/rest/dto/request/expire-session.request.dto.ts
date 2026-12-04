/**
 * -----------------------------------------------------------------------------
 * Session — Expire Request DTO
 * -----------------------------------------------------------------------------
 *
 * REST request DTO for expiring a Session.
 *
 * HTTP endpoint:
 *
 *     PATCH /sessions/:sessionPublicId/expire
 *
 * Route parameter:
 *
 *     sessionPublicId
 *
 * Request body:
 *
 *     {
 *       "referenceDate": "2026-09-01T08:00:00.000Z",
 *       "causationId": "CMD-01K3R8Y6M4"
 *     }
 *
 * Responsibilities:
 * - Validate transport-level primitive values.
 * - Require a valid ISO-8601 reference date.
 * - Accept an optional causation ID.
 * - Keep domain and persistence dependencies out of the DTO.
 *
 * The controller generates the correlation ID internally.
 *
 * The controller/application mapping boundary is responsible for converting
 * the route parameter and request body into the application command.
 *
 * Expiration lifecycle invariants remain owned by SessionAggregate.
 *
 * -----------------------------------------------------------------------------
 */

// -----------------------------------------------------------------------------
// NestJS Swagger
// -----------------------------------------------------------------------------

import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

// -----------------------------------------------------------------------------
// Class Transformer
// -----------------------------------------------------------------------------

import { Transform, type TransformFnParams } from 'class-transformer';

// -----------------------------------------------------------------------------
// Class Validator
// -----------------------------------------------------------------------------

import {
  IsDateString,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

// =============================================================================
// Helpers
// =============================================================================

const trimString = ({ value }: TransformFnParams): unknown =>
  typeof value === 'string' ? value.trim() : value;

// =============================================================================
// Constants
// =============================================================================

const MIN_CAUSATION_ID_LENGTH = 1;
const MAX_CAUSATION_ID_LENGTH = 128;

// =============================================================================
// DTO
// =============================================================================

export class ExpireSessionRequestDto {
  // ===========================================================================
  // Reference Date
  // ===========================================================================

  /**
   * Reference timestamp used by the Session aggregate to evaluate
   * its expiration invariant.
   *
   * Transport representation:
   * ISO-8601 date-time string.
   *
   * Application mapping:
   * string → Date
   */
  @ApiProperty({
    example: '2026-09-01T08:00:00.000Z',
    description:
      'ISO-8601 reference timestamp used by the Session aggregate to evaluate expiration.',
    format: 'date-time',
  })
  @IsString({
    message: 'referenceDate must be a string.',
  })
  @IsDateString(
    {},
    {
      message: 'referenceDate must be a valid ISO-8601 date-time.',
    },
  )
  referenceDate!: string;

  // ===========================================================================
  // Causation
  // ===========================================================================

  /**
   * Optional identifier of the command, event, or workflow that caused
   * this expiration operation.
   */
  @ApiPropertyOptional({
    example: 'CMD-01K3R8Y6M4',
    description:
      'Optional identifier of the command, domain event, or application operation that caused this expiration request.',
    minLength: MIN_CAUSATION_ID_LENGTH,
    maxLength: MAX_CAUSATION_ID_LENGTH,
    nullable: true,
  })
  @Transform(trimString)
  @IsOptional()
  @IsString({
    message: 'causationId must be a string.',
  })
  @MinLength(MIN_CAUSATION_ID_LENGTH, {
    message: 'causationId must not be empty.',
  })
  @MaxLength(MAX_CAUSATION_ID_LENGTH, {
    message: `causationId must not exceed ${MAX_CAUSATION_ID_LENGTH} characters.`,
  })
  causationId?: string;
}

// =============================================================================
// Exported Constants
// =============================================================================

export {
  MIN_CAUSATION_ID_LENGTH as SESSION_EXPIRE_CAUSATION_ID_MIN_LENGTH,
  MAX_CAUSATION_ID_LENGTH as SESSION_EXPIRE_CAUSATION_ID_MAX_LENGTH,
};

// =============================================================================
// Default Export
// =============================================================================

export default ExpireSessionRequestDto;
