// -----------------------------------------------------------------------------
// sisiMove Admin — Accounting Journals API
// -----------------------------------------------------------------------------
//
// Backend controller:
// AccountingJournalsController
//
// Confirmed operations:
// - Create journal.
// - List journals.
// - Find journals by source.
// - Retrieve journal by public identity.
// - Add journal entry.
// - Add journal line.
// - Post journal.
// - Reverse journal.
//
// Responsibilities:
// - Execute journal HTTP requests.
// - Use the shared authenticated API client.
// - Keep endpoint paths centralized.
//
// Non-responsibilities:
// - Journal balancing.
// - Posting eligibility.
// - Period eligibility.
// - Reversal accounting.
// - Source idempotency.
// - Account resolution.
// - Permission evaluation.
//
// These remain backend responsibilities.
//
// -----------------------------------------------------------------------------

import {
  authenticatedApiClient,
} from '@/features/authentication/http/authenticated-api-client';

import {
  ADMIN_ACCOUNTING_JOURNAL_ENDPOINTS,
  adminAccountingEndpointQuery,
} from './admin-accounting.endpoints';

import type {
  AdminAccountingJournal,
} from '../models/admin-accounting-journal.model';

import type {
  AdminAccountingCreateJournalInput,
  AdminAccountingAddJournalEntryInput,
  AdminAccountingAddJournalLineInput,
  AdminAccountingReverseJournalInput,
} from '../models/admin-accounting-journal-operations.model';

/**
 * Accounting Journals API adapter.
 */
export class AdminAccountingJournalsApi {
  // ---------------------------------------------------------------------------
  // Collection
  // ---------------------------------------------------------------------------

  /**
   * Retrieve Accounting Journals.
   *
   * The response generic allows the confirmed backend list envelope
   * to be supplied without hardcoding an unverified pagination shape.
   */
  public async getAll<TResponse = readonly AdminAccountingJournal[]>(
    query?: URLSearchParams,
  ): Promise<TResponse> {
    return authenticatedApiClient.get<TResponse>(
      adminAccountingEndpointQuery.append(
        ADMIN_ACCOUNTING_JOURNAL_ENDPOINTS.collection,
        query,
      ),
    );
  }

  // ---------------------------------------------------------------------------
  // Source lookup
  // ---------------------------------------------------------------------------

  /**
   * Retrieve journals associated with a source identity.
   *
   * The caller supplies query parameters using the exact backend
   * source-query DTO names.
   */
  public async getBySource<TResponse = readonly AdminAccountingJournal[]>(
    query: URLSearchParams,
  ): Promise<TResponse> {
    return authenticatedApiClient.get<TResponse>(
      ADMIN_ACCOUNTING_JOURNAL_ENDPOINTS.bySource(query),
    );
  }

  // ---------------------------------------------------------------------------
  // Read
  // ---------------------------------------------------------------------------

  public async getByPublicId(
    publicId: string,
  ): Promise<AdminAccountingJournal> {
    return authenticatedApiClient.get<AdminAccountingJournal>(
      ADMIN_ACCOUNTING_JOURNAL_ENDPOINTS.byPublicId(publicId),
    );
  }

  // ---------------------------------------------------------------------------
  // Create
  // ---------------------------------------------------------------------------

  public async create(
    input: AdminAccountingCreateJournalInput,
  ): Promise<AdminAccountingJournal> {
    return authenticatedApiClient.post<AdminAccountingJournal>(
      ADMIN_ACCOUNTING_JOURNAL_ENDPOINTS.collection,
      input,
    );
  }

  // ---------------------------------------------------------------------------
  // Add entry
  // ---------------------------------------------------------------------------

  public async addEntry(
    journalPublicId: string,
    input: AdminAccountingAddJournalEntryInput,
  ): Promise<AdminAccountingJournal> {
    return authenticatedApiClient.post<AdminAccountingJournal>(
      ADMIN_ACCOUNTING_JOURNAL_ENDPOINTS.entries(journalPublicId),
      input,
    );
  }

  // ---------------------------------------------------------------------------
  // Add line
  // ---------------------------------------------------------------------------

  public async addLine(
    journalPublicId: string,
    entryId: string,
    input: AdminAccountingAddJournalLineInput,
  ): Promise<AdminAccountingJournal> {
    return authenticatedApiClient.post<AdminAccountingJournal>(
      ADMIN_ACCOUNTING_JOURNAL_ENDPOINTS.lines(
        journalPublicId,
        entryId,
      ),
      input,
    );
  }

  // ---------------------------------------------------------------------------
  // Post
  // ---------------------------------------------------------------------------

  public async post(
    journalPublicId: string,
  ): Promise<AdminAccountingJournal> {
    return authenticatedApiClient.post<AdminAccountingJournal>(
      ADMIN_ACCOUNTING_JOURNAL_ENDPOINTS.post(journalPublicId),
    );
  }

  // ---------------------------------------------------------------------------
  // Reverse
  // ---------------------------------------------------------------------------

  public async reverse(
    journalPublicId: string,
    input: AdminAccountingReverseJournalInput,
  ): Promise<AdminAccountingJournal> {
    return authenticatedApiClient.post<AdminAccountingJournal>(
      ADMIN_ACCOUNTING_JOURNAL_ENDPOINTS.reverse(journalPublicId),
      input,
    );
  }
}

export const adminAccountingJournalsApi =
  new AdminAccountingJournalsApi();

export default adminAccountingJournalsApi;