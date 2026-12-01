// -----------------------------------------------------------------------------
// Accounting — Dependency Injection Providers
// -----------------------------------------------------------------------------
//
// Infrastructure dependency-injection providers for the Accounting bounded
// context.
//
// The Accounting application layer depends on repository abstractions.
//
// Aggregate repositories:
// - AccountingAccountRepository;
// - AccountingCalendarRepository;
// - AccountingPeriodRepository;
// - AccountingJournalRepository.
//
// Reporting read repository:
// - AccountingReportReadRepository.
//
// This provider file binds those abstractions to their concrete Prisma
// persistence implementations.
//
// -----------------------------------------------------------------------------
//
// Dependency direction:
//
//     Accounting Application
//              │
//              ▼
//       ACCOUNTING_TOKENS
//              │
//              └── REPOSITORIES
//                      │
//                      ├── ACCOUNTING_ACCOUNT
//                      │       │
//                      │       ▼
//                      │   PrismaAccountingAccountRepository
//                      │
//                      ├── ACCOUNTING_CALENDAR
//                      │       │
//                      │       ▼
//                      │   PrismaAccountingCalendarRepository
//                      │
//                      ├── ACCOUNTING_PERIOD
//                      │       │
//                      │       ▼
//                      │   PrismaAccountingPeriodRepository
//                      │
//                      ├── ACCOUNTING_JOURNAL
//                      │       │
//                      │       ▼
//                      │   PrismaAccountingJournalRepository
//                      │
//                      └── ACCOUNTING_REPORT_READ
//                              │
//                              ▼
//                         PrismaAccountingReportReadRepository
//
// -----------------------------------------------------------------------------
//
// IMPORTANT:
//
// Aggregate repositories are responsible for aggregate persistence.
//
// The reporting read repository is responsible for read-only reporting
// projections over persisted accounting information.
//
// The reporting read repository is NOT an aggregate repository and does not
// replace or extend the Accounting Journal aggregate repository.
//
// The application layer resolves repository abstractions through
// ACCOUNTING_TOKENS and does NOT import concrete Prisma implementations.
//
// -----------------------------------------------------------------------------
//
// Concrete infrastructure implementations are provided here at the
// composition root.
//
// Domain behavior remains inside the Accounting domain.
//
// Application orchestration remains inside command/query handlers.
//
// Persistence and reporting data access remain inside infrastructure.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// NestJS
// -----------------------------------------------------------------------------

import type { Provider } from '@nestjs/common';

// -----------------------------------------------------------------------------
// Application — Tokens
// -----------------------------------------------------------------------------

import { ACCOUNTING_TOKENS } from '../../application/accounting.tokens';

// -----------------------------------------------------------------------------
// Infrastructure — Aggregate Persistence
// -----------------------------------------------------------------------------

import { PrismaAccountingAccountRepository } from '../persistence/prisma/repositories/prisma-accounting-account.repository';

import { PrismaAccountingCalendarRepository } from '../persistence/prisma/repositories/prisma-accounting-calendar.repository';

import { PrismaAccountingPeriodRepository } from '../persistence/prisma/repositories/prisma-accounting-period.repository';

import { PrismaAccountingJournalRepository } from '../persistence/prisma/repositories/prisma-accounting-journal.repository';

// -----------------------------------------------------------------------------
// Infrastructure — Reporting Persistence
// -----------------------------------------------------------------------------

import { PrismaAccountingReportReadRepository } from '../persistence/prisma/repositories/prisma-accounting-report-read.repository';

// =============================================================================
// Providers
// =============================================================================

export const ACCOUNTING_PROVIDERS: Provider[] = [
  // ===========================================================================
  // Accounting Account Repository
  // ===========================================================================

  {
    provide: ACCOUNTING_TOKENS.REPOSITORIES.ACCOUNTING_ACCOUNT,
    useClass: PrismaAccountingAccountRepository,
  },

  // ===========================================================================
  // Accounting Calendar Repository
  // ===========================================================================

  {
    provide: ACCOUNTING_TOKENS.REPOSITORIES.ACCOUNTING_CALENDAR,
    useClass: PrismaAccountingCalendarRepository,
  },

  // ===========================================================================
  // Accounting Period Repository
  // ===========================================================================

  {
    provide: ACCOUNTING_TOKENS.REPOSITORIES.ACCOUNTING_PERIOD,
    useClass: PrismaAccountingPeriodRepository,
  },

  // ===========================================================================
  // Accounting Journal Repository
  // ===========================================================================

  {
    provide: ACCOUNTING_TOKENS.REPOSITORIES.ACCOUNTING_JOURNAL,
    useClass: PrismaAccountingJournalRepository,
  },

  // ===========================================================================
  // Accounting Reporting — Read Repository
  // ===========================================================================
  //
  // Application abstraction:
  //
  //     ACCOUNTING_TOKENS.REPOSITORIES.ACCOUNTING_REPORT_READ
  //
  // Application port:
  //
  //     AccountingReportReadRepository
  //
  // Infrastructure implementation:
  //
  //     PrismaAccountingReportReadRepository
  //
  // ---------------------------------------------------------------------------
  //
  // Provides read-only reporting data retrieval for:
  // - Trial Balance;
  // - General Ledger;
  // - Journal Register;
  // - Income Statement;
  // - Balance Sheet.
  //
  // The repository delegates report composition and calculations to the
  // registered application projection services.
  //
  // It remains separate from aggregate persistence and does not mutate
  // Accounting records.
  //
  // ---------------------------------------------------------------------------

  {
    provide: ACCOUNTING_TOKENS.REPOSITORIES.ACCOUNTING_REPORT_READ,
    useClass: PrismaAccountingReportReadRepository,
  },
];

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default ACCOUNTING_PROVIDERS;
