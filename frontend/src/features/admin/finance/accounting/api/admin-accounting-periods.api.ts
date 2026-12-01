// -----------------------------------------------------------------------------
// sisiMove Admin — Accounting Periods API
// -----------------------------------------------------------------------------
//
// Backend controller:
// AccountingPeriodsController
//
// Confirmed operations:
// - Create period.
// - List periods.
// - Retrieve period by public identity.
// - Close period.
//
// No reopen operation is exposed.
//
// Responsibilities:
// - Execute period HTTP requests.
// - Use the shared authenticated API client.
// - Keep endpoint paths centralized.
//
// Non-responsibilities:
// - Period overlap validation.
// - Period boundary validation.
// - Journal eligibility.
// - Closing authorization.
// - Reopening closed periods.
//
// These remain backend responsibilities.
//
// -----------------------------------------------------------------------------

import {
  authenticatedApiClient,
} from '@/features/authentication/http/authenticated-api-client';

import {
  ADMIN_ACCOUNTING_PERIOD_ENDPOINTS,
  adminAccountingEndpointQuery,
} from './admin-accounting.endpoints';

import type {
  AdminAccountingPeriod,
} from '../models/admin-accounting-period.model';

import type {
  AdminAccountingCreatePeriodInput,
  AdminAccountingClosePeriodInput,
} from '../models/admin-accounting-period-operations.model';

/**
 * Accounting Periods API adapter.
 */
export class AdminAccountingPeriodsApi {
  // ---------------------------------------------------------------------------
  // Collection
  // ---------------------------------------------------------------------------

  public async getAll<TResponse = readonly AdminAccountingPeriod[]>(
    query?: URLSearchParams,
  ): Promise<TResponse> {
    return authenticatedApiClient.get<TResponse>(
      adminAccountingEndpointQuery.append(
        ADMIN_ACCOUNTING_PERIOD_ENDPOINTS.collection,
        query,
      ),
    );
  }

  // ---------------------------------------------------------------------------
  // Read
  // ---------------------------------------------------------------------------

  public async getByPublicId(
    publicId: string,
  ): Promise<AdminAccountingPeriod> {
    return authenticatedApiClient.get<AdminAccountingPeriod>(
      ADMIN_ACCOUNTING_PERIOD_ENDPOINTS.byPublicId(publicId),
    );
  }

  // ---------------------------------------------------------------------------
  // Create
  // ---------------------------------------------------------------------------

  public async create(
    input: AdminAccountingCreatePeriodInput,
  ): Promise<AdminAccountingPeriod> {
    return authenticatedApiClient.post<AdminAccountingPeriod>(
      ADMIN_ACCOUNTING_PERIOD_ENDPOINTS.collection,
      input,
    );
  }

  // ---------------------------------------------------------------------------
  // Close
  // ---------------------------------------------------------------------------

  public async close(
    publicId: string,
    input?: AdminAccountingClosePeriodInput,
  ): Promise<AdminAccountingPeriod> {
    return authenticatedApiClient.patch<AdminAccountingPeriod>(
      ADMIN_ACCOUNTING_PERIOD_ENDPOINTS.close(publicId),
      input,
    );
  }
}

export const adminAccountingPeriodsApi =
  new AdminAccountingPeriodsApi();

export default adminAccountingPeriodsApi;