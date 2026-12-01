// -----------------------------------------------------------------------------
// sisiMove Admin — Accounting Accounts API
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Execute Accounting Account HTTP requests.
// - Use the shared authenticated API client.
// - Return typed Accounting Account responses.
// - Keep endpoint construction centralized.
//
// Non-responsibilities:
// - Authentication/session management.
// - Account lifecycle validation.
// - Permission evaluation.
// - Account hierarchy resolution.
// - Response transformation.
// - UI state management.
//
// Backend controller:
// AccountingAccountsController
//
// -----------------------------------------------------------------------------

import {
  authenticatedApiClient,
} from '@/features/authentication/http/authenticated-api-client';

import {
  ADMIN_ACCOUNTING_ACCOUNT_ENDPOINTS,
  adminAccountingEndpointQuery,
} from './admin-accounting.endpoints';

import type {
  AdminAccountingAccount,
} from '../models/admin-accounting-account.model';

import type {
  AdminAccountingCreateAccountInput,
  AdminAccountingUpdateAccountInput,
} from '../models/admin-accounting-account-operations.model';

/**
 * Accounting Accounts API adapter.
 */
export class AdminAccountingAccountsApi {
  // ---------------------------------------------------------------------------
  // Collection
  // ---------------------------------------------------------------------------

  /**
   * Retrieve Accounting Accounts.
   *
   * TResponse allows the caller to use the actual backend collection
   * envelope once its query DTO and response wrapper are confirmed.
   */
  public async getAll<TResponse = readonly AdminAccountingAccount[]>(
    query?: URLSearchParams,
  ): Promise<TResponse> {
    return authenticatedApiClient.get<TResponse>(
      adminAccountingEndpointQuery.append(
        ADMIN_ACCOUNTING_ACCOUNT_ENDPOINTS.collection,
        query,
      ),
    );
  }

  // ---------------------------------------------------------------------------
  // Read
  // ---------------------------------------------------------------------------

  public async getByPublicId(
    publicId: string,
  ): Promise<AdminAccountingAccount> {
    return authenticatedApiClient.get<AdminAccountingAccount>(
      ADMIN_ACCOUNTING_ACCOUNT_ENDPOINTS.byPublicId(publicId),
    );
  }

  public async getByCode(
    code: string,
  ): Promise<AdminAccountingAccount> {
    return authenticatedApiClient.get<AdminAccountingAccount>(
      ADMIN_ACCOUNTING_ACCOUNT_ENDPOINTS.byCode(code),
    );
  }

  // ---------------------------------------------------------------------------
  // Create
  // ---------------------------------------------------------------------------

  public async create(
    input: AdminAccountingCreateAccountInput,
  ): Promise<AdminAccountingAccount> {
    return authenticatedApiClient.post<AdminAccountingAccount>(
      ADMIN_ACCOUNTING_ACCOUNT_ENDPOINTS.collection,
      input,
    );
  }

  // ---------------------------------------------------------------------------
  // Update
  // ---------------------------------------------------------------------------

  public async update(
    publicId: string,
    input: AdminAccountingUpdateAccountInput,
  ): Promise<AdminAccountingAccount> {
    return authenticatedApiClient.patch<AdminAccountingAccount>(
      ADMIN_ACCOUNTING_ACCOUNT_ENDPOINTS.byPublicId(publicId),
      input,
    );
  }

  // ---------------------------------------------------------------------------
  // Activate
  // ---------------------------------------------------------------------------

  public async activate(
    publicId: string,
  ): Promise<AdminAccountingAccount> {
    return authenticatedApiClient.patch<AdminAccountingAccount>(
      ADMIN_ACCOUNTING_ACCOUNT_ENDPOINTS.activate(publicId),
    );
  }

  // ---------------------------------------------------------------------------
  // Inactivate
  // ---------------------------------------------------------------------------

  public async inactivate(
    publicId: string,
  ): Promise<AdminAccountingAccount> {
    return authenticatedApiClient.patch<AdminAccountingAccount>(
      ADMIN_ACCOUNTING_ACCOUNT_ENDPOINTS.inactivate(publicId),
    );
  }

  // ---------------------------------------------------------------------------
  // Close
  // ---------------------------------------------------------------------------

  public async close(
    publicId: string,
  ): Promise<AdminAccountingAccount> {
    return authenticatedApiClient.patch<AdminAccountingAccount>(
      ADMIN_ACCOUNTING_ACCOUNT_ENDPOINTS.close(publicId),
    );
  }
}

export const adminAccountingAccountsApi =
  new AdminAccountingAccountsApi();

export default adminAccountingAccountsApi;