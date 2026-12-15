// -----------------------------------------------------------------------------
// SisiMove — Audit Log NestJS Module
// -----------------------------------------------------------------------------
//
// Central NestJS module for the Audit Log bounded context.
//
// Registered capabilities:
//
// - Audit Event retrieval.
// - Audit Event detail retrieval.
// - Audit Log statistics.
// - Controlled Audit Event export.
//
// Persistence sources:
//
// - StoredEvent.
// - PlatformOwnershipAuditEvent.
//
// The module wires:
//
// - Administrative REST controller.
// - Infrastructure dependency-injection providers.
// - Application query handlers.
// - Audit Log dependency-injection tokens.
//
// Architectural boundaries:
//
// - Audit Event domain entities remain independent of Prisma.
// - Application query handlers coordinate read use cases.
// - Prisma persistence remains behind AuditLogReadRepository.
// - Infrastructure providers bind the repository abstraction.
// - The repository does not create or mutate audit records.
// - Audit Log endpoints are read-only.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// NestJS
// -----------------------------------------------------------------------------

import { Module } from '@nestjs/common';

// -----------------------------------------------------------------------------
// Database
// -----------------------------------------------------------------------------

import { PrismaModule } from '../../infrastructure/database/prisma/prisma.module';

// -----------------------------------------------------------------------------
// Presentation — Controllers
// -----------------------------------------------------------------------------

import { AdminAuditLogController } from './presentation/rest/controllers/admin-audit-log.controller';

// -----------------------------------------------------------------------------
// Application — Tokens
// -----------------------------------------------------------------------------

import { AUDIT_LOG_TOKENS } from './application/audit-log.tokens';

// -----------------------------------------------------------------------------
// Application — Query Handlers
// -----------------------------------------------------------------------------

import {
  GetAuditEventsHandler,
  GetAuditEventDetailsHandler,
  GetAuditStatisticsHandler,
  ExportAuditEventsHandler,
} from './application/query-handlers';

// -----------------------------------------------------------------------------
// Infrastructure — Providers
// -----------------------------------------------------------------------------

import { AUDIT_LOG_PROVIDERS } from './infrastructure/audit-log.providers';

// =============================================================================
// Module
// =============================================================================

@Module({
  // ===========================================================================
  // Imports
  // ===========================================================================

  imports: [
    // -------------------------------------------------------------------------
    // Database
    // -------------------------------------------------------------------------

    PrismaModule,
  ],

  // ===========================================================================
  // Controllers
  // ===========================================================================

  controllers: [AdminAuditLogController],

  // ===========================================================================
  // Providers
  // ===========================================================================

  providers: [
    // =========================================================================
    // Infrastructure — Dependency Injection
    // =========================================================================

    /**
     * Registers infrastructure-level dependency bindings.
     *
     * AUDIT_LOG_PROVIDERS binds the application repository abstraction
     * to its concrete Prisma implementation.
     */
    ...AUDIT_LOG_PROVIDERS,

    // =========================================================================
    // Application — Query Handlers
    // =========================================================================

    // -------------------------------------------------------------------------
    // Retrieve Audit Events
    // -------------------------------------------------------------------------

    {
      provide: AUDIT_LOG_TOKENS.QUERY_HANDLERS.GET_AUDIT_EVENTS,
      useClass: GetAuditEventsHandler,
    },

    // -------------------------------------------------------------------------
    // Retrieve One Audit Event
    // -------------------------------------------------------------------------

    {
      provide: AUDIT_LOG_TOKENS.QUERY_HANDLERS.GET_AUDIT_EVENT_DETAILS,
      useClass: GetAuditEventDetailsHandler,
    },

    // -------------------------------------------------------------------------
    // Audit Log Statistics
    // -------------------------------------------------------------------------

    {
      provide: AUDIT_LOG_TOKENS.QUERY_HANDLERS.GET_AUDIT_STATISTICS,
      useClass: GetAuditStatisticsHandler,
    },

    // -------------------------------------------------------------------------
    // Controlled Audit Event Export
    // -------------------------------------------------------------------------

    {
      provide: AUDIT_LOG_TOKENS.QUERY_HANDLERS.EXPORT_AUDIT_EVENTS,
      useClass: ExportAuditEventsHandler,
    },
  ],

  // ===========================================================================
  // Exports
  // ===========================================================================

  exports: [
    // -------------------------------------------------------------------------
    // Repository Contract
    // -------------------------------------------------------------------------

    AUDIT_LOG_TOKENS.REPOSITORY,
  ],
})
export class AuditLogModule {}

// =============================================================================
// Default Export
// =============================================================================

export default AuditLogModule;
