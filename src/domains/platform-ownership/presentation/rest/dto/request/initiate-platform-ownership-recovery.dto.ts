// -----------------------------------------------------------------------------
// sisiMove — Initiate Platform Ownership Recovery DTO
// -----------------------------------------------------------------------------
//
// REST request DTO for initiating the separately protected Platform
// Ownership Recovery process.
//
// Recovery lifecycle:
//
//     RECOVERY NOT INITIATED
//              |
//              v
//     RECOVERY INITIATED
//              |
//              v
//     RECOVERY COMPLETED
//
// Request data sources:
//
//     initiating actor -> authenticated recovery security context
//     reason           -> request body
//     initiatedAt      -> server-generated timestamp
//     correlationId    -> server-generated identifier
//     causationId      -> optional trusted request context
//
// Security:
// - Recovery initiation requires an independent platform-level
//   authorization policy.
// - Ordinary RBAC permissions must not authorize recovery initiation.
// - The initiating actor cannot be impersonated through request data.
// - Recovery initiation does not itself replace the designated owner.
// - The operation must be audited.
//
// This DTO does NOT:
// - complete ownership recovery;
// - replace the designated Platform Owner;
// - independently authorize the initiating actor;
// - bypass platform ownership protection;
// - access persistence.
//
// Recovery initiation and completion are separate protected operations.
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
 * REST request for initiating Platform Ownership Recovery.
 *
 * The application layer must independently verify:
 *
 * - the initiating actor is authorized under the protected recovery policy;
 * - recovery is not already in progress;
 * - the recovery reason is valid;
 * - the operation satisfies platform recovery requirements.
 *
 * The aggregate remains responsible for enforcing recovery lifecycle
 * invariants.
 */
export class InitiatePlatformOwnershipRecoveryRequestDto {
  // ===========================================================================
  // Recovery Reason
  // ===========================================================================

  @ApiProperty({
    example:
      'The designated Platform Owner has lost access and the protected recovery procedure is required.',
    description:
      'Explanation and justification for initiating Platform Ownership Recovery.',
    minLength: 1,
    maxLength: 1000,
  })
  @Transform(trimString)
  @IsString()
  @MinLength(1)
  @MaxLength(1000)
  reason!: string;

  // ===========================================================================
  // Causation
  // ===========================================================================

  @ApiPropertyOptional({
    example: 'CMD-01K3R8Y6M4',
    description:
      'Optional identifier of the command or operation that caused recovery initiation.',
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

export default InitiatePlatformOwnershipRecoveryRequestDto;
