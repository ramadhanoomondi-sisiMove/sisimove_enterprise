// -----------------------------------------------------------------------------
// SisiMove — Audit Log Dependency Injection Providers
// -----------------------------------------------------------------------------
//
// Infrastructure dependency-injection providers for the Audit Log domain.
//
// The application layer depends on the AuditLogReadRepository contract.
//
// This provider binds that application repository abstraction to the
// concrete Prisma implementation.
//
// Query handlers are intentionally registered separately in the
// AuditLogModule.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// NestJS
// -----------------------------------------------------------------------------

import type { Provider } from '@nestjs/common';

// -----------------------------------------------------------------------------
// Application — Tokens
// -----------------------------------------------------------------------------

import { AUDIT_LOG_TOKENS } from '../application/audit-log.tokens';

// -----------------------------------------------------------------------------
// Infrastructure — Repository
// -----------------------------------------------------------------------------

import { PrismaAuditEventRepository } from './persistence/prisma/repositories/prisma-audit-event.repository';

// -----------------------------------------------------------------------------
// Providers
// -----------------------------------------------------------------------------

/**
 * Dependency-injection providers for the Audit Log domain.
 *
 * Infrastructure is responsible for binding the AuditLogReadRepository
 * abstraction to its concrete Prisma implementation.
 *
 * The repository remains read-only and does not expose persistence
 * mutation operations through the Audit Log application boundary.
 */
export const AUDIT_LOG_PROVIDERS: Provider[] = [
  // ===========================================================================
  // Read Repository
  // ===========================================================================

  {
    provide: AUDIT_LOG_TOKENS.REPOSITORY,
    useClass: PrismaAuditEventRepository,
  },
];
