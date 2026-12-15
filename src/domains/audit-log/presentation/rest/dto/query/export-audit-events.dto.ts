// -----------------------------------------------------------------------------
// SisiMove — Export Audit Events Query DTO
// -----------------------------------------------------------------------------
//
// REST query DTO for controlled Audit Event export.
//
// Responsibilities:
//
// - Inherit standard Audit Log filters.
// - Accept an optional export limit.
// - Transform valid numeric query-string values.
// - Enforce integer and range constraints.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// NestJS Swagger
// -----------------------------------------------------------------------------

import { ApiPropertyOptional } from '@nestjs/swagger';

// -----------------------------------------------------------------------------
// Class Transformation
// -----------------------------------------------------------------------------

import { Transform, type TransformFnParams } from 'class-transformer';

// -----------------------------------------------------------------------------
// Validation
// -----------------------------------------------------------------------------

import { IsInt, IsOptional, Max, Min } from 'class-validator';

// -----------------------------------------------------------------------------
// Parent DTO
// -----------------------------------------------------------------------------

import { GetAuditEventsQueryDto } from './get-audit-events.dto';

// =============================================================================
// Transformation
// =============================================================================

/**
 * Converts a valid numeric query-string value into a number.
 *
 * Non-numeric and absent values are returned unchanged so that
 * class-validator can handle invalid input appropriately.
 */
function transformExportLimit({ value }: TransformFnParams): unknown {
  if (value === undefined || value === null || value === '') {
    return value;
  }

  if (typeof value === 'number') {
    return value;
  }

  if (typeof value === 'string') {
    const normalizedValue = value.trim();

    if (normalizedValue === '') {
      return value;
    }

    const parsedValue = Number(normalizedValue);

    return Number.isFinite(parsedValue) ? parsedValue : value;
  }

  return value;
}

// =============================================================================
// DTO
// =============================================================================

/**
 * REST query DTO for controlled Audit Event export.
 *
 * Inherits the standard Audit Log filters and adds an export limit.
 */
export class ExportAuditEventsQueryDto extends GetAuditEventsQueryDto {
  // ===========================================================================
  // Export Limit
  // ===========================================================================

  @ApiPropertyOptional({
    example: 5000,
    default: 1000,
    minimum: 1,
    maximum: 10000,
    description: 'Maximum number of events allowed in one export.',
  })
  @IsOptional()
  @Transform(transformExportLimit)
  @IsInt()
  @Min(1)
  @Max(10000)
  limit = 1000;
}

// =============================================================================
// Default Export
// =============================================================================

export default ExportAuditEventsQueryDto;
