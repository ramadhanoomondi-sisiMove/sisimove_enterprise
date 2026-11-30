// -----------------------------------------------------------------------------
// Financial Disbursements — Get Query DTO
// -----------------------------------------------------------------------------
//
// Presentation-layer request DTO for retrieving a collection of Financial
// Disbursement aggregates.
//
// The DTO carries the raw transport-level collection criteria.
//
// DTO responsibilities:
//
// - Validate incoming transport query parameters.
// - Represent the API collection request shape.
// - Validate optional collection filters.
// - Validate pagination and sorting parameters.
// - Keep transport concerns outside the domain.
//
// The application layer converts this DTO into:
//
// GetFinancialDisbursementsQuery
//
// Domain value objects are intentionally NOT created inside this DTO.
//
// This DTO does NOT:
//
// - access persistence directly;
// - expose persistence models;
// - contain internal entity identifiers;
// - rehydrate aggregates;
// - mutate Financial Disbursement aggregates;
// - execute provider operations;
// - modify Financial Account balances;
// - create or post Financial Transactions.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Swagger
// -----------------------------------------------------------------------------

import { ApiPropertyOptional } from '@nestjs/swagger';

// -----------------------------------------------------------------------------
// Transformation
// -----------------------------------------------------------------------------

import { Transform, Type } from 'class-transformer';

// -----------------------------------------------------------------------------
// Validation
// -----------------------------------------------------------------------------

import {
  ArrayNotEmpty,
  IsArray,
  IsIn,
  IsInt,
  IsISO8601,
  IsNotEmpty,
  IsOptional,
  IsString,
  Max,
  Min,
  ValidateIf,
} from 'class-validator';

// =============================================================================
// Transport Types
// =============================================================================

const FINANCIAL_DISBURSEMENT_STATUSES = [
  'PENDING',
  'PROCESSING',
  'COMPLETED',
  'FAILED',
  'CANCELLED',
] as const;

const FINANCIAL_DISBURSEMENT_SORT_FIELDS = [
  'requestedAt',
  'createdAt',
  'amount',
  'status',
] as const;

const FINANCIAL_DISBURSEMENT_SORT_DIRECTIONS = ['asc', 'desc'] as const;

// =============================================================================
// DTO
// =============================================================================

export class GetFinancialDisbursementsQueryDto {
  // ===========================================================================
  // Status Filter
  // ===========================================================================

  @ApiPropertyOptional({
    description:
      'Filter by one or more Financial Disbursement lifecycle statuses. ' +
      'Multiple statuses may be supplied as repeated query parameters or ' +
      'as a comma-separated list.',
    example: ['PENDING', 'PROCESSING'],
    enum: FINANCIAL_DISBURSEMENT_STATUSES,
    isArray: true,
  })
  @IsOptional()
  @Transform(({ value }: { value: unknown }) => {
    if (typeof value === 'string') {
      return value.split(',').map((status) => status.trim());
    }

    return value;
  })
  @IsArray()
  @ArrayNotEmpty()
  @IsString({ each: true })
  @IsIn([...FINANCIAL_DISBURSEMENT_STATUSES], { each: true })
  readonly statuses?: string[];

  // ===========================================================================
  // Source Financial Account Filter
  // ===========================================================================

  @ApiPropertyOptional({
    description:
      'Public identity of the source Financial Account. ' +
      'When omitted, disbursements across all source accounts are included.',
    example: '01J8Q8A1B2C3D4E5F6G7H8I9J0',
  })
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  readonly sourceAccountPublicId?: string;

  // ===========================================================================
  // Business Reference Filter
  // ===========================================================================

  @ApiPropertyOptional({
    description:
      'Business reference type. Must be supplied together with referencePublicId.',
    example: 'BOOKING',
  })
  @ValidateIf(
    (dto: GetFinancialDisbursementsQueryDto) =>
      dto.referenceType !== undefined || dto.referencePublicId !== undefined,
  )
  @IsString()
  @IsNotEmpty()
  readonly referenceType?: string;

  @ApiPropertyOptional({
    description:
      'Public identity of the referenced business entity. ' +
      'Must be supplied together with referenceType.',
    example: '01J8Q8A1B2C3D4E5F6G7H8I9J0',
  })
  @ValidateIf(
    (dto: GetFinancialDisbursementsQueryDto) =>
      dto.referenceType !== undefined || dto.referencePublicId !== undefined,
  )
  @IsString()
  @IsNotEmpty()
  readonly referencePublicId?: string;

  // ===========================================================================
  // Requested Date Range
  // ===========================================================================

  @ApiPropertyOptional({
    description:
      'Inclusive lower boundary for the Financial Disbursement requestedAt date.',
    example: '2026-11-01T00:00:00.000Z',
    format: 'date-time',
  })
  @IsOptional()
  @IsISO8601({
    strict: true,
    strictSeparator: true,
  })
  readonly requestedFrom?: string;

  @ApiPropertyOptional({
    description:
      'Inclusive upper boundary for the Financial Disbursement requestedAt date.',
    example: '2026-11-30T23:59:59.999Z',
    format: 'date-time',
  })
  @IsOptional()
  @IsISO8601({
    strict: true,
    strictSeparator: true,
  })
  readonly requestedTo?: string;

  // ===========================================================================
  // Pagination
  // ===========================================================================

  @ApiPropertyOptional({
    description:
      'Number of matching records to skip before returning the requested page.',
    example: 0,
    default: 0,
    minimum: 0,
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  readonly skip: number = 0;

  @ApiPropertyOptional({
    description:
      'Maximum number of Financial Disbursement records returned per page.',
    example: 20,
    default: 20,
    minimum: 1,
    maximum: 100,
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  readonly take: number = 20;

  // ===========================================================================
  // Sorting
  // ===========================================================================

  @ApiPropertyOptional({
    description: 'Financial Disbursement field used to order the collection.',
    example: 'requestedAt',
    default: 'requestedAt',
    enum: FINANCIAL_DISBURSEMENT_SORT_FIELDS,
  })
  @IsOptional()
  @IsString()
  @IsIn([...FINANCIAL_DISBURSEMENT_SORT_FIELDS])
  readonly sortBy: 'requestedAt' | 'createdAt' | 'amount' | 'status' =
    'requestedAt';

  @ApiPropertyOptional({
    description: 'Sorting direction.',
    example: 'desc',
    default: 'desc',
    enum: FINANCIAL_DISBURSEMENT_SORT_DIRECTIONS,
  })
  @IsOptional()
  @IsString()
  @IsIn([...FINANCIAL_DISBURSEMENT_SORT_DIRECTIONS])
  readonly sortDirection: 'asc' | 'desc' = 'desc';
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default GetFinancialDisbursementsQueryDto;
