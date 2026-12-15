import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform, type TransformFnParams } from 'class-transformer';
import {
  IsDateString,
  IsIn,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

import { AuditEventFilter } from '../../../../domain/value-objects/audit-event-filter.vo';

import type { AuditEventCategoryValue } from '../../../../domain/value-objects/audit-event-category.vo';
import type { AuditEventSourceValue } from '../../../../domain/value-objects/audit-event-source.vo';

const trimString = ({ value }: TransformFnParams): unknown =>
  typeof value === 'string' ? value.trim() : value;

const CATEGORIES = [
  'DOMAIN',
  'INTEGRATION',
  'SECURITY',
  'PLATFORM_OWNERSHIP',
] as const;

const SOURCES = ['STORED_EVENT', 'PLATFORM_OWNERSHIP'] as const;

/**
 * REST query DTO for retrieving filtered Audit Log statistics.
 */
export class GetAuditStatisticsQueryDto {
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

  @ApiPropertyOptional()
  @IsOptional()
  @Transform(trimString)
  @IsString()
  @MaxLength(200)
  actorPublicId?: string;

  @ApiPropertyOptional()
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

  @ApiPropertyOptional()
  @IsOptional()
  @IsDateString()
  fromDate?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsDateString()
  toDate?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @Transform(trimString)
  @IsString()
  @MaxLength(200)
  searchTerm?: string;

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
      page: 1,
      pageSize: 1,
    });
  }
}

export default GetAuditStatisticsQueryDto;
