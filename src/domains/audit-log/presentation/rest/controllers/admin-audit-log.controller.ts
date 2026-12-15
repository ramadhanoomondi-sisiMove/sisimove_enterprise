// -----------------------------------------------------------------------------
// SisiMove — Admin Audit Log REST Controller
// -----------------------------------------------------------------------------
//
// Administrative REST controller for the read-only Audit Log domain.
//
// Responsibilities:
// - Authenticate administrative requests.
// - Enforce Audit Log read permission.
// - Convert validated REST DTOs into application queries.
// - Dispatch application query handlers.
// - Map application results into REST response models.
//
// Security:
// - Every endpoint requires authentication.
// - Every endpoint requires the audit-log:read permission.
// - Actor Identity IDs are never accepted as authoritative identity claims.
// - The controller does not access Prisma.
// - The controller does not mutate audit records.
//
// Audit protection:
// - No create endpoints.
// - No update endpoints.
// - No delete endpoints.
//
// Authorization:
// - JwtAuthGuard
// - PermissionsGuard
// - audit-log:read
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// NestJS
// -----------------------------------------------------------------------------

import {
  Controller,
  Get,
  Inject,
  Param,
  Query,
  UseGuards,
} from '@nestjs/common';

// -----------------------------------------------------------------------------
// Swagger
// -----------------------------------------------------------------------------

import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiTags,
} from '@nestjs/swagger';

// -----------------------------------------------------------------------------
// Foundation — Security
// -----------------------------------------------------------------------------

import {
  JwtAuthGuard,
  PermissionsGuard,
  RequirePermissions,
} from '../../../../../foundation/security/auth';

// -----------------------------------------------------------------------------
// Foundation — Application
// -----------------------------------------------------------------------------

import type { QueryHandler } from '../../../../../foundation/kernel/application/query-handler';

// -----------------------------------------------------------------------------
// Application — Tokens
// -----------------------------------------------------------------------------

import { AUDIT_LOG_TOKENS } from '../../../application/audit-log.tokens';

// -----------------------------------------------------------------------------
// Application — Queries
// -----------------------------------------------------------------------------

import {
  GetAuditEventsQuery,
  GetAuditEventDetailsQuery,
  GetAuditStatisticsQuery,
  ExportAuditEventsQuery,
} from '../../../application/queries';

// -----------------------------------------------------------------------------
// Domain — Entities
// -----------------------------------------------------------------------------

import type { AuditEventEntity } from '../../../domain/entities/audit-event.entity';

// -----------------------------------------------------------------------------
// Domain — Value Objects
// -----------------------------------------------------------------------------

import { AuditEventPublicId } from '../../../domain/value-objects/audit-event-public-id.vo';

// -----------------------------------------------------------------------------
// Application — Result Types
// -----------------------------------------------------------------------------

import type {
  AuditEventPage,
  AuditLogStatistics,
  AuditEventExportResult,
} from '../../../application/audit-log.tokens';

// -----------------------------------------------------------------------------
// Presentation — Query DTOs
// -----------------------------------------------------------------------------

import {
  GetAuditEventsQueryDto,
  GetAuditEventDetailsQueryDto,
  GetAuditStatisticsQueryDto,
  ExportAuditEventsQueryDto,
} from '../dto/query';

// -----------------------------------------------------------------------------
// Presentation — Response Models
// -----------------------------------------------------------------------------

import type {
  AuditEventResponse,
  AuditEventPageResponse,
  AuditLogStatisticsResponse,
  AuditEventExportResponse,
} from '../mappers/audit-event-response.mapper';

// -----------------------------------------------------------------------------
// Presentation — Response Mapper
// -----------------------------------------------------------------------------

import { AuditEventResponseMapper } from '../mappers/audit-event-response.mapper';

// =============================================================================
// Controller
// =============================================================================

@ApiTags('Admin Audit Log')
@ApiBearerAuth('access-token')
@Controller('admin/audit-log')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@RequirePermissions('audit-log:read')
export class AdminAuditLogController {
  // ===========================================================================
  // Constructor
  // ===========================================================================

  public constructor(
    // -------------------------------------------------------------------------
    // Query Handlers
    // -------------------------------------------------------------------------

    @Inject(AUDIT_LOG_TOKENS.QUERY_HANDLERS.GET_AUDIT_EVENTS)
    private readonly getAuditEventsHandler: QueryHandler<
      GetAuditEventsQuery,
      AuditEventPage
    >,

    @Inject(AUDIT_LOG_TOKENS.QUERY_HANDLERS.GET_AUDIT_EVENT_DETAILS)
    private readonly getAuditEventDetailsHandler: QueryHandler<
      GetAuditEventDetailsQuery,
      AuditEventEntity
    >,

    @Inject(AUDIT_LOG_TOKENS.QUERY_HANDLERS.GET_AUDIT_STATISTICS)
    private readonly getAuditStatisticsHandler: QueryHandler<
      GetAuditStatisticsQuery,
      AuditLogStatistics
    >,

    @Inject(AUDIT_LOG_TOKENS.QUERY_HANDLERS.EXPORT_AUDIT_EVENTS)
    private readonly exportAuditEventsHandler: QueryHandler<
      ExportAuditEventsQuery,
      AuditEventExportResult
    >,
  ) {}

  // ===========================================================================
  // List Audit Events
  // ===========================================================================

  /**
   * GET /admin/audit-log/events
   *
   * Retrieves a filtered and paginated collection of Audit Events.
   *
   * Authorization:
   * - JwtAuthGuard
   * - PermissionsGuard
   * - audit-log:read
   */
  @Get('events')
  @ApiOperation({
    summary: 'List Audit Log events',
    description:
      'Retrieves filtered and paginated normalized Audit Events from the supported audit sources.',
  })
  public async getAuditEvents(
    @Query() dto: GetAuditEventsQueryDto,
  ): Promise<AuditEventPageResponse> {
    const query = new GetAuditEventsQuery(dto.toFilter());

    const page = await this.getAuditEventsHandler.execute(query);

    return AuditEventResponseMapper.fromPage(page);
  }

  // ===========================================================================
  // Get Audit Event Details
  // ===========================================================================

  /**
   * GET /admin/audit-log/events/:auditEventPublicId
   *
   * Retrieves one Audit Event using its public identity.
   *
   * Authorization:
   * - JwtAuthGuard
   * - PermissionsGuard
   * - audit-log:read
   */
  @Get('events/:auditEventPublicId')
  @ApiOperation({
    summary: 'Get Audit Event details',
    description:
      'Retrieves one normalized Audit Event using its public identifier.',
  })
  @ApiParam({
    name: 'auditEventPublicId',
    type: String,
    required: true,
    example: 'AEVT-01ABCDEF',
  })
  public async getAuditEventDetails(
    @Param() dto: GetAuditEventDetailsQueryDto,
  ): Promise<AuditEventResponse> {
    const query = new GetAuditEventDetailsQuery(
      new AuditEventPublicId(dto.auditEventPublicId),
    );

    const event = await this.getAuditEventDetailsHandler.execute(query);

    return AuditEventResponseMapper.toResponse(event);
  }

  // ===========================================================================
  // Get Audit Statistics
  // ===========================================================================

  /**
   * GET /admin/audit-log/statistics
   *
   * Retrieves Audit Log statistics.
   *
   * Optional filters restrict the statistics to matching records.
   *
   * Authorization:
   * - JwtAuthGuard
   * - PermissionsGuard
   * - audit-log:read
   */
  @Get('statistics')
  @ApiOperation({
    summary: 'Get Audit Log statistics',
    description:
      'Returns total event counts, category counts, source counts, today counts and the latest matching event timestamp.',
  })
  public async getAuditStatistics(
    @Query() dto: GetAuditStatisticsQueryDto,
  ): Promise<AuditLogStatisticsResponse> {
    const query = new GetAuditStatisticsQuery(dto.toFilter());

    const statistics = await this.getAuditStatisticsHandler.execute(query);

    return AuditEventResponseMapper.fromStatistics(statistics);
  }

  // ===========================================================================
  // Export Audit Events
  // ===========================================================================

  /**
   * GET /admin/audit-log/export
   *
   * Retrieves matching events for controlled export.
   *
   * Export configuration:
   * - Format: CSV
   * - Maximum records: dto.limit
   *
   * The format is the second constructor argument.
   * The maximum record count is the third constructor argument.
   *
   * The application handler enforces the export record limit.
   *
   * Authorization:
   * - JwtAuthGuard
   * - PermissionsGuard
   * - audit-log:read
   */
  @Get('export')
  @ApiOperation({
    summary: 'Export Audit Log events',
    description:
      'Retrieves a controlled, filtered collection of Audit Events subject to the configured export limit.',
  })
  public async exportAuditEvents(
    @Query() dto: ExportAuditEventsQueryDto,
  ): Promise<AuditEventExportResponse> {
    const query = new ExportAuditEventsQuery(dto.toFilter(), 'CSV', dto.limit);

    const result = await this.exportAuditEventsHandler.execute(query);

    return AuditEventResponseMapper.fromExport(result, dto.limit);
  }
}

// -----------------------------------------------------------------------------
// End of Controller
// -----------------------------------------------------------------------------
