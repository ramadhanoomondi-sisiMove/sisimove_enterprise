// -----------------------------------------------------------------------------
// sisiMove — Cancel Platform Ownership Change Request DTO
// -----------------------------------------------------------------------------
//
// REST request DTO for cancelling an existing Platform Ownership Change
// Request.
//
// Endpoint:
//
// PATCH /platform-ownership/change-requests/:changeRequestPublicId/cancel
//
// Lifecycle transition:
//
//     PENDING -> CANCELLED
//
// Request data sources:
//
//     changeRequestPublicId -> URL parameter
//     cancelling actor      -> authenticated JWT Identity
//     cancellationReason    -> request body
//     cancelledAt           -> server-generated timestamp
//     correlationId         -> server-generated identifier
//
// Security:
// - The client cannot impersonate the cancelling actor.
// - The client cannot manipulate the cancellation timestamp.
// - The client cannot select another request through the body.
// - Application handlers independently enforce authorization.
//
// Cancellation does not change the designated Platform Owner.
//
// -----------------------------------------------------------------------------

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

import { IsOptional, IsString, MaxLength, MinLength } from 'class-validator';

// -----------------------------------------------------------------------------
// Helpers
// -----------------------------------------------------------------------------

const trimString = ({ value }: TransformFnParams): unknown =>
  typeof value === 'string' ? value.trim() : value;

// =============================================================================
// DTO
// =============================================================================

/**
 * REST request for cancelling a Platform Ownership Change Request.
 *
 * Represents the intent to perform:
 *
 *     PENDING -> CANCELLED
 *
 * The aggregate remains responsible for validating the lifecycle transition.
 */
export class CancelPlatformOwnershipChangeRequestDto {
  // ===========================================================================
  // Cancellation Reason
  // ===========================================================================

  @ApiProperty({
    example: 'The ownership succession request is no longer required.',
    description:
      'Human-readable explanation for cancelling the ownership-change request.',
    minLength: 1,
    maxLength: 1000,
  })
  @Transform(trimString)
  @IsString()
  @MinLength(1)
  @MaxLength(1000)
  cancellationReason!: string;

  // ===========================================================================
  // Causation
  // ===========================================================================

  @ApiPropertyOptional({
    example: 'CMD-01K3R8Y6M4',
    description:
      'Optional identifier of the command or operation that caused this cancellation.',
    maxLength: 128,
  })
  @Transform(trimString)
  @IsOptional()
  @IsString()
  @MinLength(1)
  @MaxLength(128)
  causationId?: string;
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default CancelPlatformOwnershipChangeRequestDto;
