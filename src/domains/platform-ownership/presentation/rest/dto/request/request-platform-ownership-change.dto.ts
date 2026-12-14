// -----------------------------------------------------------------------------
// sisiMove — Request Platform Ownership Change DTO
// -----------------------------------------------------------------------------
//
// REST request DTO for requesting a change of the designated SisiMove
// Platform Owner.
//
// Lifecycle:
//
//     CURRENT OWNER / AUTHORIZED RECOVERY CONTEXT
//                    |
//                    v
//          OWNERSHIP CHANGE REQUESTED
//                    |
//                    v
//                  PENDING
//
// Request data sources:
//
//     proposedOwnerIdentityPublicId -> request body
//     requestedByIdentityPublicId   -> authenticated security context
//     reason                        -> request body
//     expiresAt                     -> optional request body value
//     metadata                      -> optional request body value
//     correlationId                 -> server-generated identifier
//     causationId                   -> optional trusted request context
//
// Security:
// - The requesting actor must be independently authorized.
// - The actor identity must come from the authenticated security context.
// - The proposed Identity must be verified as valid and active.
// - The server controls correlation identifiers and request timestamps.
// - Ownership change approval and completion remain separate operations.
//
// This DTO does NOT:
// - approve an ownership change;
// - reject an ownership change;
// - complete an ownership transfer;
// - replace the designated Platform Owner;
// - authorize the requesting actor;
// - bypass platform ownership protection;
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

import {
  IsDateString,
  IsObject,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';

// -----------------------------------------------------------------------------
// Helpers
// -----------------------------------------------------------------------------

const trimString = ({ value }: TransformFnParams): unknown =>
  typeof value === 'string' ? value.trim() : value;

// =============================================================================
// DTO
// =============================================================================

/**
 * REST request for creating a Platform Ownership Change Request.
 *
 * The application layer must independently:
 *
 * - authorize the requesting actor under the ownership-change policy;
 * - verify the proposed Identity exists and is active;
 * - verify that the requested transition is permitted;
 * - enforce any exceptional approval requirements.
 *
 * The aggregate remains responsible for ownership lifecycle invariants.
 */
export class RequestPlatformOwnershipChangeRequestDto {
  // ===========================================================================
  // Proposed Platform Owner
  // ===========================================================================

  @ApiProperty({
    example: 'ID-WQC6Y7G',
    description:
      'Public identifier of the Identity proposed as the replacement Platform Owner.',
    maxLength: 128,
  })
  @Transform(trimString)
  @IsString()
  @MinLength(1)
  @MaxLength(128)
  @Matches(/^ID-[A-Z0-9]+$/, {
    message:
      'proposedOwnerIdentityPublicId must be a valid Identity public identifier.',
  })
  proposedOwnerIdentityPublicId!: string;

  // ===========================================================================
  // Ownership Change Reason
  // ===========================================================================

  @ApiProperty({
    example: 'Approved platform ownership succession.',
    description:
      'Human-readable reason explaining why the ownership change is being requested.',
    minLength: 1,
    maxLength: 1000,
  })
  @Transform(trimString)
  @IsString()
  @MinLength(1)
  @MaxLength(1000)
  reason!: string;

  // ===========================================================================
  // Request Expiration
  // ===========================================================================

  @ApiPropertyOptional({
    example: '2026-12-19T10:30:00.000Z',
    description:
      'Optional ISO 8601 expiration timestamp. The application layer must verify that it is later than the request creation time.',
    format: 'date-time',
  })
  @Transform(trimString)
  @IsOptional()
  @IsDateString(
    {},
    {
      message: 'expiresAt must be a valid ISO 8601 date-time.',
    },
  )
  expiresAt?: string;

  // ===========================================================================
  // Metadata
  // ===========================================================================

  @ApiPropertyOptional({
    example: {
      source: 'platform-ownership-management',
      reference: 'SUCCESSION-001',
    },
    description:
      'Optional structured metadata associated with the ownership change request.',
    type: 'object',
    additionalProperties: true,
  })
  @IsOptional()
  @IsObject()
  metadata?: Record<string, unknown>;

  // ===========================================================================
  // Causation
  // ===========================================================================

  @ApiPropertyOptional({
    example: 'CMD-01K3R8Y6M4',
    description:
      'Optional identifier of the trusted command or operation that caused this ownership change request.',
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

export default RequestPlatformOwnershipChangeRequestDto;
