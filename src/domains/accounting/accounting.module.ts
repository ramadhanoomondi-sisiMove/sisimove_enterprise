// -----------------------------------------------------------------------------
// Accounting — NestJS Module
// -----------------------------------------------------------------------------
//
// Central NestJS module for the Accounting bounded context.
//
// Registered capabilities:
//
// - Accounting Account aggregate;
// - Accounting Period aggregate;
// - Accounting Journal aggregate;
// - chart-of-accounts lifecycle;
// - accounting-period lifecycle;
// - journal composition;
// - journal posting;
// - journal reversal;
// - accounting queries;
// - accounting reporting.
//
// The module wires:
//
// - REST controllers;
// - infrastructure repository providers;
// - application command handlers;
// - application query handlers;
// - accounting reporting projection services.
//
// Domain behavior remains inside:
//
// - AccountingAccountAggregate;
// - AccountingPeriodAggregate;
// - AccountingJournalAggregate.
//
// Application handlers coordinate use cases and depend only on application
// abstractions and ports.
//
// Aggregate repository abstractions:
//
// - AccountingAccountRepository;
// - AccountingCalendarRepository;
// - AccountingPeriodRepository;
// - AccountingJournalRepository.
//
// Reporting read-side abstraction:
//
// - AccountingReportReadRepository.
//
// Infrastructure implements these abstractions through:
//
// - PrismaAccountingAccountRepository;
// - PrismaAccountingCalendarRepository;
// - PrismaAccountingPeriodRepository;
// - PrismaAccountingJournalRepository;
// - PrismaAccountingReportReadRepository.
//
// Reporting is a read-only capability. It does not introduce a reporting
// aggregate, reporting persistence model, or reporting database table.
//
// -----------------------------------------------------------------------------
// Aggregate boundaries:
//
// AccountingAccountAggregate
// └── AccountingAccountEntity
//
// AccountingPeriodAggregate
// └── AccountingPeriodEntity
//
// AccountingJournalAggregate
// └── AccountingJournalEntity
//     └── AccountingJournalEntryEntity
//         └── AccountingJournalLineEntity
//
// -----------------------------------------------------------------------------
// Infrastructure boundaries:
//
// Aggregate repositories:
//
// Accounting Application
//          │
//          ▼
//   ACCOUNTING_TOKENS
//          │
//          └── REPOSITORIES
//                  │
//                  ├── ACCOUNTING_ACCOUNT
//                  │       └── PrismaAccountingAccountRepository
//                  │
//                  ├── ACCOUNTING_CALENDAR
//                  │       └── PrismaAccountingCalendarRepository
//                  │
//                  ├── ACCOUNTING_PERIOD
//                  │       └── PrismaAccountingPeriodRepository
//                  │
//                  └── ACCOUNTING_JOURNAL
//                          └── PrismaAccountingJournalRepository
//
// Reporting read side:
//
// Reporting Query Handlers
//          │
//          ▼
//   ACCOUNTING_TOKENS
//          │
//          └── ACCOUNTING_REPORT_READ
//                  │
//                  ▼
//       PrismaAccountingReportReadRepository
//                  │
//                  ▼
//          Accounting Database
//
// -----------------------------------------------------------------------------
// Prisma:
//
// PrismaModule provides PrismaService to the concrete Accounting Prisma
// repositories.
//
// Repository bindings are centralized in:
//
//     infrastructure/dependency-injection/accounting.providers.ts
//
// The repositories remain hidden behind their application-facing tokens.
//
// -----------------------------------------------------------------------------
// Application command handlers:
//
// Accounting Account:
//
// - CreateAccountingAccountHandler
// - UpdateAccountingAccountHandler
// - ActivateAccountingAccountHandler
// - InactivateAccountingAccountHandler
// - CloseAccountingAccountHandler
//
// Accounting Period:
//
// - CreateAccountingPeriodHandler
// - CloseAccountingPeriodHandler
//
// Accounting Journal:
//
// - CreateAccountingJournalHandler
// - AddAccountingJournalEntryHandler
// - AddAccountingJournalLineHandler
// - PostAccountingJournalHandler
// - ReverseAccountingJournalHandler
//
// -----------------------------------------------------------------------------
// Application query handlers:
//
// Accounting Account:
//
// - GetAccountingAccountHandler
// - GetAccountingAccountsHandler
// - GetAccountingAccountByCodeHandler
//
// Accounting Period:
//
// - GetAccountingPeriodHandler
// - GetAccountingPeriodsHandler
//
// Accounting Journal:
//
// - GetAccountingJournalHandler
// - GetAccountingJournalsHandler
// - GetAccountingJournalsBySourceHandler
//
// Accounting Reporting:
//
// - GetTrialBalanceHandler
// - GetGeneralLedgerHandler
// - GetJournalRegisterHandler
// - GetIncomeStatementHandler
// - GetBalanceSheetHandler
//
// -----------------------------------------------------------------------------
// Reporting projection services:
//
// - AccountingReportCalculationService
// - AccountingTrialBalanceProjectionService
// - AccountingGeneralLedgerProjectionService
// - AccountingJournalRegisterProjectionService
// - AccountingIncomeStatementProjectionService
// - AccountingBalanceSheetProjectionService
//
// Projection services transform repository read data into application report
// contracts. They do not persist reporting data.
//
// -----------------------------------------------------------------------------
// Dependency direction:
//
// Presentation
//      │
//      ▼
// Application
//      │
//      ├── Aggregate repository abstractions
//      │
//      ├── Reporting read-side port
//      │
//      └── Reporting projection services
//              │
//              ▼
//       Infrastructure DI
//              │
//              ├── Aggregate Prisma repositories
//              │
//              └── PrismaAccountingReportReadRepository
//
// The application layer does not import concrete infrastructure
// implementations.
//
// -----------------------------------------------------------------------------
// Module boundary:
//
// AccountingModule owns:
//
// - controller registration;
// - repository provider registration;
// - command-handler registration;
// - query-handler registration;
// - reporting projection service registration;
// - Accounting bootstrap provisioners.
//
// Concrete Prisma repositories remain internal to AccountingModule.
//
// -----------------------------------------------------------------------------
// IMPORTANT:
//
// Handler and repository registrations MUST use the exact tokens defined in:
//
//     application/accounting.tokens.ts
//
// Repository bindings are maintained in:
//
//     infrastructure/dependency-injection/accounting.providers.ts
//
// No additional or inferred tokens are introduced here.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// NestJS
// -----------------------------------------------------------------------------

import { Module } from '@nestjs/common';

// -----------------------------------------------------------------------------
// Infrastructure — Database
// -----------------------------------------------------------------------------

import { PrismaModule } from '../../infrastructure/database/prisma/prisma.module';

// -----------------------------------------------------------------------------
// Presentation — Controllers
// -----------------------------------------------------------------------------

import {
  AccountingAccountsController,
  AccountingJournalsController,
  AccountingPeriodsController,
} from './presentation/rest/controllers';

import AccountingReportsController from './presentation/rest/controllers/accounting-reports.controller';

// -----------------------------------------------------------------------------
// Infrastructure — Dependency Injection
// -----------------------------------------------------------------------------

import { ACCOUNTING_PROVIDERS } from './infrastructure/dependency-injection/accounting.providers';

// -----------------------------------------------------------------------------
// Application — Tokens
// -----------------------------------------------------------------------------

import { ACCOUNTING_TOKENS } from './application/accounting.tokens';

// -----------------------------------------------------------------------------
// Application — Bootstrap Provisioners
// -----------------------------------------------------------------------------

import { PlatformGlAccountsProvisioner } from './application/bootstrap/platform-gl-accounts.provisioner';

import { PlatformAccountingCalendarProvisioner } from './application/bootstrap/platform-accounting-calendar.provisioner';

import { AccountingPeriodProvisioner } from './application/bootstrap/accounting-period.provisioner';

// -----------------------------------------------------------------------------
// Foundation — Shared Infrastructure Tokens
// -----------------------------------------------------------------------------

import { UNIT_OF_WORK } from '../../foundation/persistence/unit-of-work.token';

import type { AccountingAccountRepository } from './domain/repositories/accounting-account.repository';

import type { AccountingCalendarRepository } from './domain/repositories/accounting-calendar.repository';

import type { AccountingPeriodRepository } from './domain/repositories/accounting-period.repository';

import type { UnitOfWork } from '../../foundation/persistence/unit-of-work.interface';

// -----------------------------------------------------------------------------
// Infrastructure — Event Registration
// -----------------------------------------------------------------------------

import { EventRehydratorRegistry } from '../../infrastructure/events/event-rehydrator.registry';

import { AccountingEventRegistry } from './domain/events/registry/AccountingEventRegistry';

// -----------------------------------------------------------------------------
// Application — Reporting Projection Services
// -----------------------------------------------------------------------------

import { AccountingReportCalculationService } from './application/services/accounting-report-calculation.service';

import { AccountingTrialBalanceProjectionService } from './application/services/accounting-trial-balance-projection.service';

import { AccountingGeneralLedgerProjectionService } from './application/services/accounting-general-ledger-projection.service';

import { AccountingJournalRegisterProjectionService } from './application/services/accounting-journal-register-projection.service';

import { AccountingIncomeStatementProjectionService } from './application/services/accounting-income-statement-projection.service';

import { AccountingBalanceSheetProjectionService } from './application/services/accounting-balance-sheet-projection.service';

// -----------------------------------------------------------------------------
// Application — Command Handlers
// -----------------------------------------------------------------------------

import {
  ActivateAccountingAccountHandler,
  AddAccountingJournalEntryHandler,
  AddAccountingJournalLineHandler,
  CloseAccountingAccountHandler,
  CloseAccountingPeriodHandler,
  CreateAccountingAccountHandler,
  CreateAccountingJournalHandler,
  CreateAccountingPeriodHandler,
  InactivateAccountingAccountHandler,
  PostAccountingJournalHandler,
  ReverseAccountingJournalHandler,
  UpdateAccountingAccountHandler,
} from './application/command-handlers';

// -----------------------------------------------------------------------------
// Application — Query Handlers
// -----------------------------------------------------------------------------

import {
  GetAccountingAccountByCodeHandler,
  GetAccountingAccountHandler,
  GetAccountingAccountsHandler,
  GetAccountingJournalHandler,
  GetAccountingJournalsBySourceHandler,
  GetAccountingJournalsHandler,
  GetAccountingPeriodHandler,
  GetAccountingPeriodsHandler,
} from './application/query-handlers';

// -----------------------------------------------------------------------------
// Application — Reporting Query Handlers
// -----------------------------------------------------------------------------

import GetTrialBalanceHandler from './application/query-handlers/reporting/get-trial-balance.handler';

import GetGeneralLedgerHandler from './application/query-handlers/reporting/get-general-ledger.handler';

import GetJournalRegisterHandler from './application/query-handlers/reporting/get-journal-register.handler';

import GetIncomeStatementHandler from './application/query-handlers/reporting/get-income-statement.handler';

import GetBalanceSheetHandler from './application/query-handlers/reporting/get-balance-sheet.handler';

// =============================================================================
// Accounting Module
// =============================================================================

@Module({
  // ===========================================================================
  // Imports
  // ===========================================================================

  // PrismaModule provides PrismaService to the concrete Accounting Prisma
  // repositories registered through ACCOUNTING_PROVIDERS.

  imports: [PrismaModule],

  // ===========================================================================
  // Controllers
  // ===========================================================================

  // Accounting REST transport boundary.
  //
  // Controllers contain no domain business rules.

  controllers: [
    AccountingAccountsController,
    AccountingPeriodsController,
    AccountingJournalsController,
    AccountingReportsController,
  ],

  // ===========================================================================
  // Providers
  // ===========================================================================

  // Infrastructure repository bindings are supplied by
  // ACCOUNTING_PROVIDERS.
  //
  // Application handlers are bound to their exact Accounting DI tokens.

  providers: [
    // =========================================================================
    // Infrastructure — Repository Providers
    // =========================================================================

    ...ACCOUNTING_PROVIDERS,

    // =========================================================================
    // Application — Accounting Reporting Services
    // =========================================================================

    AccountingReportCalculationService,
    AccountingTrialBalanceProjectionService,
    AccountingGeneralLedgerProjectionService,
    AccountingJournalRegisterProjectionService,
    AccountingIncomeStatementProjectionService,
    AccountingBalanceSheetProjectionService,

    // =========================================================================
    // Accounting — Event Registry
    // =========================================================================

    {
      provide: AccountingEventRegistry,
      useFactory: (registry: EventRehydratorRegistry) => {
        const accountingEventRegistry = new AccountingEventRegistry();

        registry.register(accountingEventRegistry);

        return accountingEventRegistry;
      },
      inject: [EventRehydratorRegistry],
    },

    // =========================================================================
    // Platform Accounting Calendar — Provisioner
    // =========================================================================

    // Creates the immutable PLATFORM Accounting Calendar when it does not
    // already exist. Existing configuration and lifecycle state are preserved.

    {
      provide: PlatformAccountingCalendarProvisioner,
      useFactory: (
        calendarRepository: AccountingCalendarRepository,
        unitOfWork: UnitOfWork,
      ) =>
        new PlatformAccountingCalendarProvisioner(
          calendarRepository,
          unitOfWork,
        ),
      inject: [
        ACCOUNTING_TOKENS.REPOSITORIES.ACCOUNTING_CALENDAR,
        UNIT_OF_WORK,
      ],
    },

    // =========================================================================
    // Accounting Period — Provisioner
    // =========================================================================

    // Provisions the current month and the next 23 months for the PLATFORM
    // Accounting Calendar. Existing and closed periods are preserved.

    {
      provide: AccountingPeriodProvisioner,
      useFactory: (
        platformCalendarProvisioner: PlatformAccountingCalendarProvisioner,
        calendarRepository: AccountingCalendarRepository,
        periodRepository: AccountingPeriodRepository,
        unitOfWork: UnitOfWork,
      ) =>
        new AccountingPeriodProvisioner(
          platformCalendarProvisioner,
          calendarRepository,
          periodRepository,
          unitOfWork,
        ),
      inject: [
        PlatformAccountingCalendarProvisioner,
        ACCOUNTING_TOKENS.REPOSITORIES.ACCOUNTING_CALENDAR,
        ACCOUNTING_TOKENS.REPOSITORIES.ACCOUNTING_PERIOD,
        UNIT_OF_WORK,
      ],
    },

    // =========================================================================
    // Platform GL — Chart of Accounts Provisioner
    // =========================================================================

    // The provisioner runs automatically through OnApplicationBootstrap.
    //
    // It receives the Accounting Account repository abstraction and the
    // shared UnitOfWork token.

    {
      provide: PlatformGlAccountsProvisioner,
      useFactory: (
        accountRepository: AccountingAccountRepository,
        unitOfWork: UnitOfWork,
      ) => new PlatformGlAccountsProvisioner(accountRepository, unitOfWork),
      inject: [ACCOUNTING_TOKENS.REPOSITORIES.ACCOUNTING_ACCOUNT, UNIT_OF_WORK],
    },

    // =========================================================================
    // Accounting Account — Command Handlers
    // =========================================================================

    {
      provide: ACCOUNTING_TOKENS.COMMAND_HANDLERS.CREATE_ACCOUNTING_ACCOUNT,
      useClass: CreateAccountingAccountHandler,
    },

    {
      provide: ACCOUNTING_TOKENS.COMMAND_HANDLERS.UPDATE_ACCOUNTING_ACCOUNT,
      useClass: UpdateAccountingAccountHandler,
    },

    {
      provide: ACCOUNTING_TOKENS.COMMAND_HANDLERS.ACTIVATE_ACCOUNTING_ACCOUNT,
      useClass: ActivateAccountingAccountHandler,
    },

    {
      provide: ACCOUNTING_TOKENS.COMMAND_HANDLERS.INACTIVATE_ACCOUNTING_ACCOUNT,
      useClass: InactivateAccountingAccountHandler,
    },

    {
      provide: ACCOUNTING_TOKENS.COMMAND_HANDLERS.CLOSE_ACCOUNTING_ACCOUNT,
      useClass: CloseAccountingAccountHandler,
    },

    // =========================================================================
    // Accounting Period — Command Handlers
    // =========================================================================

    {
      provide: ACCOUNTING_TOKENS.COMMAND_HANDLERS.CREATE_ACCOUNTING_PERIOD,
      useClass: CreateAccountingPeriodHandler,
    },

    {
      provide: ACCOUNTING_TOKENS.COMMAND_HANDLERS.CLOSE_ACCOUNTING_PERIOD,
      useClass: CloseAccountingPeriodHandler,
    },

    // =========================================================================
    // Accounting Journal — Command Handlers
    // =========================================================================

    {
      provide: ACCOUNTING_TOKENS.COMMAND_HANDLERS.CREATE_ACCOUNTING_JOURNAL,
      useClass: CreateAccountingJournalHandler,
    },

    {
      provide: ACCOUNTING_TOKENS.COMMAND_HANDLERS.ADD_ACCOUNTING_JOURNAL_ENTRY,
      useClass: AddAccountingJournalEntryHandler,
    },

    {
      provide: ACCOUNTING_TOKENS.COMMAND_HANDLERS.ADD_ACCOUNTING_JOURNAL_LINE,
      useClass: AddAccountingJournalLineHandler,
    },

    {
      provide: ACCOUNTING_TOKENS.COMMAND_HANDLERS.POST_ACCOUNTING_JOURNAL,
      useClass: PostAccountingJournalHandler,
    },

    {
      provide: ACCOUNTING_TOKENS.COMMAND_HANDLERS.REVERSE_ACCOUNTING_JOURNAL,
      useClass: ReverseAccountingJournalHandler,
    },

    // =========================================================================
    // Accounting Account — Query Handlers
    // =========================================================================

    {
      provide: ACCOUNTING_TOKENS.QUERY_HANDLERS.GET_ACCOUNTING_ACCOUNT,
      useClass: GetAccountingAccountHandler,
    },

    {
      provide: ACCOUNTING_TOKENS.QUERY_HANDLERS.GET_ACCOUNTING_ACCOUNTS,
      useClass: GetAccountingAccountsHandler,
    },

    {
      provide: ACCOUNTING_TOKENS.QUERY_HANDLERS.GET_ACCOUNTING_ACCOUNT_BY_CODE,
      useClass: GetAccountingAccountByCodeHandler,
    },

    // =========================================================================
    // Accounting Period — Query Handlers
    // =========================================================================

    {
      provide: ACCOUNTING_TOKENS.QUERY_HANDLERS.GET_ACCOUNTING_PERIOD,
      useClass: GetAccountingPeriodHandler,
    },

    {
      provide: ACCOUNTING_TOKENS.QUERY_HANDLERS.GET_ACCOUNTING_PERIODS,
      useClass: GetAccountingPeriodsHandler,
    },

    // =========================================================================
    // Accounting Journal — Query Handlers
    // =========================================================================

    {
      provide: ACCOUNTING_TOKENS.QUERY_HANDLERS.GET_ACCOUNTING_JOURNAL,
      useClass: GetAccountingJournalHandler,
    },

    {
      provide: ACCOUNTING_TOKENS.QUERY_HANDLERS.GET_ACCOUNTING_JOURNALS,
      useClass: GetAccountingJournalsHandler,
    },

    {
      provide:
        ACCOUNTING_TOKENS.QUERY_HANDLERS.GET_ACCOUNTING_JOURNALS_BY_SOURCE,
      useClass: GetAccountingJournalsBySourceHandler,
    },

    // =========================================================================
    // Accounting Reporting — Query Handlers
    // =========================================================================

    {
      provide: ACCOUNTING_TOKENS.QUERY_HANDLERS.GET_ACCOUNTING_TRIAL_BALANCE,
      useClass: GetTrialBalanceHandler,
    },

    {
      provide: ACCOUNTING_TOKENS.QUERY_HANDLERS.GET_ACCOUNTING_GENERAL_LEDGER,
      useClass: GetGeneralLedgerHandler,
    },

    {
      provide: ACCOUNTING_TOKENS.QUERY_HANDLERS.GET_ACCOUNTING_JOURNAL_REGISTER,
      useClass: GetJournalRegisterHandler,
    },

    {
      provide: ACCOUNTING_TOKENS.QUERY_HANDLERS.GET_ACCOUNTING_INCOME_STATEMENT,
      useClass: GetIncomeStatementHandler,
    },

    {
      provide: ACCOUNTING_TOKENS.QUERY_HANDLERS.GET_ACCOUNTING_BALANCE_SHEET,
      useClass: GetBalanceSheetHandler,
    },
  ],

  // ===========================================================================
  // Exports
  // ===========================================================================

  // Expose application-facing tokens only.
  //
  // Concrete Prisma repositories remain private to AccountingModule.

  exports: [
    // =========================================================================
    // Platform GL — Provisioner
    // =========================================================================

    PlatformGlAccountsProvisioner,

    // =========================================================================
    // Repositories
    // =========================================================================

    ACCOUNTING_TOKENS.REPOSITORIES.ACCOUNTING_ACCOUNT,

    ACCOUNTING_TOKENS.REPOSITORIES.ACCOUNTING_CALENDAR,

    ACCOUNTING_TOKENS.REPOSITORIES.ACCOUNTING_PERIOD,

    ACCOUNTING_TOKENS.REPOSITORIES.ACCOUNTING_JOURNAL,

    // =========================================================================
    // Accounting Account — Command Handlers
    // =========================================================================

    ACCOUNTING_TOKENS.COMMAND_HANDLERS.CREATE_ACCOUNTING_ACCOUNT,

    ACCOUNTING_TOKENS.COMMAND_HANDLERS.UPDATE_ACCOUNTING_ACCOUNT,

    ACCOUNTING_TOKENS.COMMAND_HANDLERS.ACTIVATE_ACCOUNTING_ACCOUNT,

    ACCOUNTING_TOKENS.COMMAND_HANDLERS.INACTIVATE_ACCOUNTING_ACCOUNT,

    ACCOUNTING_TOKENS.COMMAND_HANDLERS.CLOSE_ACCOUNTING_ACCOUNT,

    // =========================================================================
    // Accounting Period — Command Handlers
    // =========================================================================

    ACCOUNTING_TOKENS.COMMAND_HANDLERS.CREATE_ACCOUNTING_PERIOD,

    ACCOUNTING_TOKENS.COMMAND_HANDLERS.CLOSE_ACCOUNTING_PERIOD,

    // =========================================================================
    // Accounting Journal — Command Handlers
    // =========================================================================

    ACCOUNTING_TOKENS.COMMAND_HANDLERS.CREATE_ACCOUNTING_JOURNAL,

    ACCOUNTING_TOKENS.COMMAND_HANDLERS.ADD_ACCOUNTING_JOURNAL_ENTRY,

    ACCOUNTING_TOKENS.COMMAND_HANDLERS.ADD_ACCOUNTING_JOURNAL_LINE,

    ACCOUNTING_TOKENS.COMMAND_HANDLERS.POST_ACCOUNTING_JOURNAL,

    ACCOUNTING_TOKENS.COMMAND_HANDLERS.REVERSE_ACCOUNTING_JOURNAL,

    // =========================================================================
    // Accounting Account — Query Handlers
    // =========================================================================

    ACCOUNTING_TOKENS.QUERY_HANDLERS.GET_ACCOUNTING_ACCOUNT,

    ACCOUNTING_TOKENS.QUERY_HANDLERS.GET_ACCOUNTING_ACCOUNTS,

    ACCOUNTING_TOKENS.QUERY_HANDLERS.GET_ACCOUNTING_ACCOUNT_BY_CODE,

    // =========================================================================
    // Accounting Period — Query Handlers
    // =========================================================================

    ACCOUNTING_TOKENS.QUERY_HANDLERS.GET_ACCOUNTING_PERIOD,

    ACCOUNTING_TOKENS.QUERY_HANDLERS.GET_ACCOUNTING_PERIODS,

    // =========================================================================
    // Accounting Journal — Query Handlers
    // =========================================================================

    ACCOUNTING_TOKENS.QUERY_HANDLERS.GET_ACCOUNTING_JOURNAL,

    ACCOUNTING_TOKENS.QUERY_HANDLERS.GET_ACCOUNTING_JOURNALS,

    ACCOUNTING_TOKENS.QUERY_HANDLERS.GET_ACCOUNTING_JOURNALS_BY_SOURCE,
  ],
})
export class AccountingModule {}

// =============================================================================
// Default Export
// =============================================================================

export default AccountingModule;
