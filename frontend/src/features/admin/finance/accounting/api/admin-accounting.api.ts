// -----------------------------------------------------------------------------
// sisiMove Admin — Accounting API Facade
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Provide one entry point for Accounting feature API adapters.
// - Reuse the existing feature API instances.
// - Provide explicit registration for the Reports API.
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

import {
  AdminAccountingReportsApi,
  type AdminAccountingReportsEndpointMap,
} from './admin-accounting-reports.api';

export class AdminAccountingApi {
  public readonly accounts = adminAccountingAccountsApi;

  public readonly journals = adminAccountingJournalsApi;

  public readonly periods = adminAccountingPeriodsApi;

  /**
   * Creates a Reports API adapter from confirmed backend endpoints.
   *
   * This is intentionally not initialized with guessed routes.
   */
  public createReportsApi(
    endpoints: AdminAccountingReportsEndpointMap,
  ): AdminAccountingReportsApi {
    return new AdminAccountingReportsApi(endpoints);
  }
}

export const adminAccountingApi = new AdminAccountingApi();

export default adminAccountingApi;