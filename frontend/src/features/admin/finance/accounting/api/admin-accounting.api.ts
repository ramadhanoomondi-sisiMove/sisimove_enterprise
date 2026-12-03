
// -----------------------------------------------------------------------------
// sisiMove Admin — Accounting API Facade
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Provide one entry point for Accounting feature API adapters.
// - Reuse the existing feature API instances.
// - Expose the Reports API through the shared facade.
//
// Non-responsibilities:
// - HTTP execution.
// - Authentication.
// - Business rules.
// - Response mapping.
// - Query-state management.
//
// -----------------------------------------------------------------------------

import {
  adminAccountingAccountsApi,
} from './admin-accounting-accounts.api';

import {
  adminAccountingJournalsApi,
} from './admin-accounting-journals.api';

import {
  adminAccountingPeriodsApi,
} from './admin-accounting-periods.api';

import AdminAccountingReportsApi from './admin-accounting-reports.api';

// =============================================================================
// API FACADE
// =============================================================================

export class AdminAccountingApi {
  public readonly accounts = adminAccountingAccountsApi;

  public readonly journals = adminAccountingJournalsApi;

  public readonly periods = adminAccountingPeriodsApi;

  public readonly reports = new AdminAccountingReportsApi();
}

// =============================================================================
// SHARED INSTANCE
// =============================================================================

export const adminAccountingApi = new AdminAccountingApi();

export default adminAccountingApi;
