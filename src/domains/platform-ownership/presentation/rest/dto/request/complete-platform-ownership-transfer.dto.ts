// -----------------------------------------------------------------------------
// sisiMove — Complete Platform Ownership Transfer DTO
// -----------------------------------------------------------------------------
//
// REST request DTO for completing an approved Platform Ownership Change
// Request.
//
// Endpoint:
//
// PATCH /platform-ownership/change-requests/:changeRequestPublicId/complete
//
// Lifecycle:
//
//     APPROVED -> COMPLETED
//                    |
//                    v
//          NEW PLATFORM OWNER DESIGNATED
//
// Request data sources:
//
//     changeRequestPublicId -> URL parameter
//     completing actor      -> authenticated security context
//     reason                -> request body
//     completedAt           -> server-generated timestamp
//     correlationId         -> server-generated identifier
//     causationId           -> optional trusted request context
//
// Security:
// - Only an approved ownership-change request may be completed.
// - The completing actor must pass the independent platform-level
//   authorization policy.
// - The proposed owner is obtained from the approved change request.
// - The client cannot nominate a different owner during completion.
// - The operation must be transactionally persisted and audited.
//
// This DTO does NOT:
// - approve an ownership-change request;
// - independently nominate a replacement owner;
// - authorize the completing actor;
// - bypass ownership protection;
// - modify Identity records;
// - access persistence.
//
// Transfer completion is an exceptional, separately protected operation.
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
 * REST request for completing an approved Platform Ownership Transfer.
 *
 * The application layer must verify:
 *
 * - the ownership-change request exists;
 * - the request has been approved;
 * - the request has not expired or been cancelled;
 * - the completing actor is authorized through the protected
 *   platform-level workflow;
 * - the proposed owner Identity is valid and active.
 *
 * The aggregate remains responsible for enforcing ownership lifecycle
 * invariants.
 */
export class CompletePlatformOwnershipTransferRequestDto {
  // ===========================================================================
  // Transfer Reason
  // ===========================================================================

  @ApiProperty({
    example: 'The approved platform ownership succession is being completed.',
    description:
      'Explanation and justification for completing the approved Platform Ownership Transfer.',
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
      'Optional identifier of the command or operation that caused this ownership transfer.',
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

export default CompletePlatformOwnershipTransferRequestDto;
