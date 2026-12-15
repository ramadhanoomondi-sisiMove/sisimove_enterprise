// -----------------------------------------------------------------------------
// SisiMove — Get Audit Event Details Query DTO
// -----------------------------------------------------------------------------
//
// REST parameter DTO for retrieving one Audit Event.
//
// Responsibilities:
//
// - Accept an Audit Event public identifier.
// - Normalize surrounding whitespace.
// - Validate identifier type and length.
// - Restrict identifiers to supported characters.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// NestJS Swagger
// -----------------------------------------------------------------------------

import { ApiProperty } from '@nestjs/swagger';

// -----------------------------------------------------------------------------
// Class Transformation
// -----------------------------------------------------------------------------

import { Transform, type TransformFnParams } from 'class-transformer';

// -----------------------------------------------------------------------------
// Validation
// -----------------------------------------------------------------------------

import { IsString, Matches, MaxLength, MinLength } from 'class-validator';

// =============================================================================
// Transformation
// =============================================================================

/**
 * Trims surrounding whitespace from string identifiers.
 *
 * Non-string values are preserved for class-validator to reject.
 */
function transformAuditEventPublicId({ value }: TransformFnParams): unknown {
  if (typeof value !== 'string') {
    return value;
  }

  return value.trim();
}

// =============================================================================
// DTO
// =============================================================================

/**
 * REST parameter DTO for retrieving one Audit Event.
 */
export class GetAuditEventDetailsQueryDto {
  // ===========================================================================
  // Audit Event Public Identifier
  // ===========================================================================

  @ApiProperty({
    example: 'AEVT-01ABCDEF',
    description: 'Public identifier of the Audit Event.',
  })
  @Transform(transformAuditEventPublicId)
  @IsString()
  @MinLength(1)
  @MaxLength(128)
  @Matches(/^[A-Za-z0-9_-]+$/, {
    message: 'auditEventPublicId contains unsupported characters.',
  })
  auditEventPublicId!: string;
}

// =============================================================================
// Default Export
// =============================================================================

export default GetAuditEventDetailsQueryDto;
