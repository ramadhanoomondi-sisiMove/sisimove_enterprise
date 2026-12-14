// -----------------------------------------------------------------------------
// Platform Ownership — Get Platform Ownership Change Request Query DTO
// -----------------------------------------------------------------------------
//
// REST query DTO for retrieving a specific Platform Ownership Change Request.
//
// Query-to-application mapping:
//
//     changeRequestPublicId
//         -> PlatformOwnershipChangeRequestPublicId
//
// This DTO does NOT:
// - modify the ownership change request;
// - approve or reject a request;
// - expose internal database identifiers;
// - perform authorization;
// - access persistence.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// NestJS Swagger
// -----------------------------------------------------------------------------

import { ApiProperty } from '@nestjs/swagger';

// -----------------------------------------------------------------------------
// Class Transformer
// -----------------------------------------------------------------------------

import { Transform, type TransformFnParams } from 'class-transformer';

// -----------------------------------------------------------------------------
// Class Validator
// -----------------------------------------------------------------------------

import { IsString, Matches, MaxLength, MinLength } from 'class-validator';

// -----------------------------------------------------------------------------
// Helpers
// -----------------------------------------------------------------------------

const trimString = ({ value }: TransformFnParams): unknown =>
  typeof value === 'string' ? value.trim() : value;

// =============================================================================
// DTO
// =============================================================================

/**
 * REST query DTO for retrieving a Platform Ownership Change Request
 * using its public identifier.
 */
export class GetPlatformOwnershipChangeRequestQueryDto {
  // ===========================================================================
  // Change Request Public Identifier
  // ===========================================================================

  @ApiProperty({
    example: 'POCR-WQC6Y7G',
    description:
      'Public identifier of the Platform Ownership Change Request to retrieve.',
  })
  @Transform(trimString)
  @IsString()
  @MinLength(1)
  @MaxLength(128)
  @Matches(/^POCR-[A-Z0-9]+$/, {
    message:
      'changeRequestPublicId must be a valid Platform Ownership Change Request public identifier.',
  })
  changeRequestPublicId!: string;
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default GetPlatformOwnershipChangeRequestQueryDto;
