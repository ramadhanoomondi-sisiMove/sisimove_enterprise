
// -----------------------------------------------------------------------------
// sisiMove Admin — Accounting Reports API
// -----------------------------------------------------------------------------
//
// Integration boundary for Accounting reporting.
//
// Responsibilities:
// - Execute authenticated report read requests.
// - Use centralized Accounting report endpoint definitions.
// - Reuse the shared authenticated API client.
// - Pass report filters through query parameters.
//
// Non-responsibilities:
// - Calculate financial statements.
// - Classify journal lines.
// - Determine report accounting rules.
// - Perform report authorization.
// - Construct or duplicate backend routes.
//
// -----------------------------------------------------------------------------

import {
  authenticatedApiClient,
} from '@/features/authentication/http/authenticated-api-client';

import type {
  AdminAccountingTrialBalance,
} from '../models/admin-accounting-trial-balance.model';

import type {
  AdminAccountingGeneralLedger,
} from '../models/admin-accounting-general-ledger.model';

import type {
  AdminAccountingIncomeStatement,
} from '../models/admin-accounting-income-statement.model';

import type {
  AdminAccountingBalanceSheet,
} from '../models/admin-accounting-balance-sheet.model';

import type {
  AdminAccountingJournalRegister,
} from '../models/admin-accounting-journal-register.model';

import {
  ADMIN_ACCOUNTING_REPORT_ENDPOINTS,
} from './admin-accounting.endpoints';

// =============================================================================
// API
// =============================================================================

export class AdminAccountingReportsApi {
  // ===========================================================================
  // Trial Balance
  // ===========================================================================

  public async getTrialBalance(
    query?: URLSearchParams,
  ): Promise<AdminAccountingTrialBalance> {
    return authenticatedApiClient.get<AdminAccountingTrialBalance>(
      ADMIN_ACCOUNTING_REPORT_ENDPOINTS.trialBalance(query),
    );
  }

  // ===========================================================================
  // General Ledger
  // ===========================================================================

  public async getGeneralLedger(
    query?: URLSearchParams,
  ): Promise<AdminAccountingGeneralLedger> {
    return authenticatedApiClient.get<AdminAccountingGeneralLedger>(
      ADMIN_ACCOUNTING_REPORT_ENDPOINTS.generalLedger(query),
    );
  }

  // ===========================================================================
  // Income Statement
  // ===========================================================================

  public async getIncomeStatement(
    query?: URLSearchParams,
  ): Promise<AdminAccountingIncomeStatement> {
    return authenticatedApiClient.get<AdminAccountingIncomeStatement>(
      ADMIN_ACCOUNTING_REPORT_ENDPOINTS.incomeStatement(query),
    );
  }

  // ===========================================================================
  // Balance Sheet
  // ===========================================================================

  public async getBalanceSheet(
    query?: URLSearchParams,
  ): Promise<AdminAccountingBalanceSheet> {
    return authenticatedApiClient.get<AdminAccountingBalanceSheet>(
      ADMIN_ACCOUNTING_REPORT_ENDPOINTS.balanceSheet(query),
    );
  }

  // ===========================================================================
  // Journal Register
  // ===========================================================================

  public async getJournalRegister(
    query?: URLSearchParams,
  ): Promise<AdminAccountingJournalRegister> {
    return authenticatedApiClient.get<AdminAccountingJournalRegister>(
      ADMIN_ACCOUNTING_REPORT_ENDPOINTS.journalRegister(query),
    );
  }
}

// =============================================================================
// Default Export
// =============================================================================

export default AdminAccountingReportsApi;
