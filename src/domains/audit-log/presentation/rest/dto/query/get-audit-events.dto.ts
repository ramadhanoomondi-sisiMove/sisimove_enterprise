import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform, type TransformFnParams } from 'class-transformer';
import {
  IsDateString,
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
} from 'class-validator';

import { AuditEventFilter } from '../../../../domain/value-objects/audit-event-filter.vo';

import type { AuditEventCategoryValue } from '../../../../domain/value-objects/audit-event-category.vo';
import type { AuditEventSourceValue } from '../../../../domain/value-objects/audit-event-source.vo';

const trimString = ({ value }: TransformFnParams): unknown =>
  typeof value === 'string' ? value.trim() : value;

const toNumber = ({ value }: TransformFnParams): unknown =>
  value === undefined || value === null || value === '' ? value : Number(value);

const CATEGORIES = [
  'DOMAIN',
  'INTEGRATION',
  'SECURITY',
  'PLATFORM_OWNERSHIP',
] as const;

const SOURCES = ['STORED_EVENT', 'PLATFORM_OWNERSHIP'] as const;

/**
 * REST query DTO for filtering and paginating Audit Log events.
 */
export class GetAuditEventsQueryDto {
  @ApiPropertyOptional({ enum: CATEGORIES })
  @IsOptional()
  @Transform(trimString)
  @IsIn(CATEGORIES)
  category?: AuditEventCategoryValue;

  @ApiPropertyOptional({ enum: SOURCES })
  @IsOptional()
  @Transform(trimString)
  @IsIn(SOURCES)
  source?: AuditEventSourceValue;

  @ApiPropertyOptional({ example: 'IDENTITY-01ABC' })
  @IsOptional()
  @Transform(trimString)
  @IsString()
  @MaxLength(200)
  actorPublicId?: string;

  @ApiPropertyOptional({ example: 'IDENTITY_CREATED' })
  @IsOptional()
  @Transform(trimString)
  @IsString()
  @MaxLength(200)
  eventName?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @Transform(trimString)
  @IsString()
  @MaxLength(200)
  aggregateId?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @Transform(trimString)
  @IsString()
  @MaxLength(200)
  aggregateType?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @Transform(trimString)
  @IsString()
  @MaxLength(200)
  correlationId?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @Transform(trimString)
  @IsString()
  @MaxLength(200)
  causationId?: string;

  @ApiPropertyOptional({
    example: '2026-12-01T00:00:00.000Z',
    description: 'Inclusive lower date boundary in ISO 8601 format.',
  })
  @IsOptional()
  @IsDateString()
  fromDate?: string;

  @ApiPropertyOptional({
    example: '2026-12-15T23:59:59.999Z',
    description: 'Inclusive upper date boundary in ISO 8601 format.',
  })
  @IsOptional()
  @IsDateString()
  toDate?: string;

  @ApiPropertyOptional({ example: 'ownership transfer' })
  @IsOptional()
  @Transform(trimString)
  @IsString()
  @MaxLength(200)
  searchTerm?: string;

  @ApiPropertyOptional({ example: 1, default: 1, minimum: 1 })
  @IsOptional()
  @Transform(toNumber)
  @IsInt()
  @Min(1)
  page = 1;

  @ApiPropertyOptional({
    example: 25,
    default: 25,
    minimum: 1,
    maximum: 100,
  })
  @IsOptional()
  @Transform(toNumber)
  @IsInt()
  @Min(1)
  @Max(100)
  pageSize = 25;

  /**
   * Converts validated REST query values into the domain filter.
   *
   * Optional fields are conditionally included to remain compatible
   * with exactOptionalPropertyTypes.
   */
  public toFilter(): AuditEventFilter {
    return AuditEventFilter.create({
      ...(this.category !== undefined ? { category: this.category } : {}),
      ...(this.source !== undefined ? { source: this.source } : {}),
      ...(this.actorPublicId !== undefined
        ? { actorPublicId: this.actorPublicId }
        : {}),
      ...(this.eventName !== undefined ? { eventName: this.eventName } : {}),
      ...(this.aggregateId !== undefined
        ? { aggregateId: this.aggregateId }
        : {}),
      ...(this.aggregateType !== undefined
        ? { aggregateType: this.aggregateType }
        : {}),
      ...(this.correlationId !== undefined
        ? { correlationId: this.correlationId }
        : {}),
      ...(this.causationId !== undefined
        ? { causationId: this.causationId }
        : {}),
      ...(this.fromDate !== undefined
        ? { fromDate: new Date(this.fromDate) }
        : {}),
      ...(this.toDate !== undefined ? { toDate: new Date(this.toDate) } : {}),
      ...(this.searchTerm !== undefined ? { searchTerm: this.searchTerm } : {}),
      page: this.page,
      pageSize: this.pageSize,
    });
  }
}

export default GetAuditEventsQueryDto;
