// -----------------------------------------------------------------------------
// sisiMove — Complete Platform Ownership Recovery DTO
// -----------------------------------------------------------------------------
//
// REST request DTO for completing the separately protected Platform Ownership
// Recovery process.
//
// Recovery lifecycle:
//
//     RECOVERY INITIATED
//              |
//              v
//     RECOVERY COMPLETED
//              |
//              v
//     RECOVERED OWNER DESIGNATED
//
// Request data sources:
//
//     recoveredOwnerIdentityPublicId -> request body
//     completedByIdentityPublicId    -> authenticated recovery actor
//     reason                         -> request body
//     completedAt                    -> server-generated timestamp
//     metadata                       -> optional request body
//     correlationId                  -> server-generated identifier
//     causationId                    -> optional trusted request context
//
// Security:
// - Recovery must have been initiated previously.
// - The completing actor must pass the independent recovery authorization
//   policy.
// - Ordinary RBAC permissions must not authorize recovery completion.
// - The recovered Identity must be independently verified.
// - Recovery completion must be audited.
//
// This DTO does NOT:
// - initiate ownership recovery;
// - independently authorize recovery completion;
// - bypass recovery protection;
// - directly access persistence;
// - modify Identity records.
//
// Recovery completion is an exceptional platform-level operation.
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
 * REST request for completing Platform Ownership Recovery.
 *
 * The application layer must verify:
 *
 * - recovery was previously initiated;
 * - the completing actor is authorized under the independent recovery policy;
 * - the proposed recovered Identity is valid and active;
 * - the recovery workflow is eligible for completion.
 *
 * The aggregate remains responsible for enforcing ownership invariants.
 */
export class CompletePlatformOwnershipRecoveryRequestDto {
  // ===========================================================================
  // Recovered Owner Identity
  // ===========================================================================

  @ApiProperty({
    example: 'ID-WQC6Y7G',
    description:
      'Public identifier of the Identity to designate as the recovered Platform Owner.',
    maxLength: 128,
  })
  @Transform(trimString)
  @IsString()
  @MinLength(1)
  @MaxLength(128)
  @Matches(/^ID-[A-Z0-9]+$/, {
    message:
      'recoveredOwnerIdentityPublicId must be a valid Identity public identifier.',
  })
  recoveredOwnerIdentityPublicId!: string;

  // ===========================================================================
  // Recovery Reason
  // ===========================================================================

  @ApiProperty({
    example:
      'The designated platform owner Identity has been recovered through the approved recovery procedure.',
    description:
      'Explanation and justification for completing Platform Ownership Recovery.',
    minLength: 1,
    maxLength: 1000,
  })
  @Transform(trimString)
  @IsString()
  @MinLength(1)
  @MaxLength(1000)
  reason!: string;

  // ===========================================================================
  // Metadata
  // ===========================================================================

  @ApiPropertyOptional({
    example: {
      recoveryReference: 'REC-2026-001',
      verificationMethod: 'PROTECTED_RECOVERY_REVIEW',
    },
    description:
      'Optional additional recovery context for audit and traceability.',
    type: 'object',
    additionalProperties: true,
  })
  @IsOptional()
  @IsObject()
  metadata?: Record<string, unknown>;
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default CompletePlatformOwnershipRecoveryRequestDto;
