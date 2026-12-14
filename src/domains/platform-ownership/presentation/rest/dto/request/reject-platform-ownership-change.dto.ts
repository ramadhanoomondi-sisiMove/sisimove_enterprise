// -----------------------------------------------------------------------------
// sisiMove — Reject Platform Ownership Change Request DTO
// -----------------------------------------------------------------------------
//
// REST request DTO for rejecting an existing Platform Ownership Change Request.
//
// Lifecycle transition:
//
//     PENDING -> REJECTED
//
// Request data sources:
//
//     changeRequestPublicId       -> URL parameter
//     reviewedByIdentityPublicId -> authenticated identity
//     rejectionReason            -> request body
//     reviewedAt                 -> server-generated timestamp
//     correlationId              -> server-generated identifier
//     causationId                -> optional trusted request context
//
// Security:
// - The reviewing actor must be independently authorized.
// - The actor identity must come from the authenticated security context.
// - The request ID must come from the route parameter.
// - The server controls review timestamps and correlation identifiers.
// - Rejection does not change the designated Platform Owner.
//
// This DTO does NOT:
// - complete an ownership transfer;
// - replace the designated Platform Owner;
// - authorize the reviewing actor;
// - bypass ownership protection;
// - modify Identity records;
// - access persistence.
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
 * REST request for rejecting a Platform Ownership Change Request.
 *
 * Represents the application-level intent to perform:
 *
 *     PENDING -> REJECTED
 *
 * The application layer must independently authorize the reviewing actor.
 * The aggregate remains responsible for enforcing lifecycle invariants.
 */
export class RejectPlatformOwnershipChangeRequestDto {
  // ===========================================================================
  // Rejection Reason
  // ===========================================================================

  @ApiProperty({
    example: 'The proposed ownership succession has not been authorized.',
    description:
      'Human-readable explanation for rejecting the ownership change request.',
    minLength: 1,
    maxLength: 1024,
  })
  @Transform(trimString)
  @IsString()
  @MinLength(1)
  @MaxLength(1024)
  rejectionReason!: string;

  // ===========================================================================
  // Causation
  // ===========================================================================

  @ApiPropertyOptional({
    example: 'CMD-01K3R8Y6M4',
    description:
      'Optional identifier of the command or operation that caused this rejection.',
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

export default RejectPlatformOwnershipChangeRequestDto;
