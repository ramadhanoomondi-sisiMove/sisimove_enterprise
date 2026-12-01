
/**
 * -----------------------------------------------------------------------------
 * sisiMove Admin — Accounting API Endpoints
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 * - Centralize confirmed Accounting controller paths.
 * - Encode public identifiers and account codes safely.
 * - Provide consistent query-string construction.
 * - Expose Accounting reporting endpoints.
 *
 * Non-responsibilities:
 * - HTTP execution.
 * - Authentication.
 * - Request serialization of feature filters.
 * - Response mapping.
 * - Business validation.
 *
 * -----------------------------------------------------------------------------
 */

// =============================================================================
// Root
// =============================================================================

const ACCOUNTING_ROOT = '/accounting';

// =============================================================================
// Shared Helpers
// =============================================================================

const encodePathSegment = (value: string): string =>
  encodeURIComponent(value);

const appendQuery = (
  path: string,
  query?: URLSearchParams,
): string => {
  if (query === undefined || query.size === 0) {
    return path;
  }

  return `${path}?${query.toString()}`;
};

// =============================================================================
// Accounts
// =============================================================================

const ACCOUNT_PATH = `${ACCOUNTING_ROOT}/accounts`;

export const ADMIN_ACCOUNTING_ACCOUNT_ENDPOINTS = {
  collection: ACCOUNT_PATH,

  byCode: (code: string): string =>
    `${ACCOUNT_PATH}/code/${encodePathSegment(code)}`,

  byPublicId: (publicId: string): string =>
    `${ACCOUNT_PATH}/${encodePathSegment(publicId)}`,

  activate: (publicId: string): string =>
    `${ACCOUNT_PATH}/${encodePathSegment(publicId)}/activate`,

  inactivate: (publicId: string): string =>
    `${ACCOUNT_PATH}/${encodePathSegment(publicId)}/inactivate`,

  close: (publicId: string): string =>
    `${ACCOUNT_PATH}/${encodePathSegment(publicId)}/close`,
} as const;

// =============================================================================
// Journals
// =============================================================================

const JOURNAL_PATH = `${ACCOUNTING_ROOT}/journals`;

export const ADMIN_ACCOUNTING_JOURNAL_ENDPOINTS = {
  collection: JOURNAL_PATH,

  byPublicId: (publicId: string): string =>
    `${JOURNAL_PATH}/${encodePathSegment(publicId)}`,

  bySource: (query?: URLSearchParams): string =>
    appendQuery(`${JOURNAL_PATH}/source`, query),

  entries: (journalPublicId: string): string =>
    `${JOURNAL_PATH}/${encodePathSegment(journalPublicId)}/entries`,

  lines: (
    journalPublicId: string,
    entryId: string,
  ): string =>
    `${JOURNAL_PATH}/${encodePathSegment(journalPublicId)}` +
    `/entries/${encodePathSegment(entryId)}/lines`,

  post: (journalPublicId: string): string =>
    `${JOURNAL_PATH}/${encodePathSegment(journalPublicId)}/post`,

  reverse: (journalPublicId: string): string =>
    `${JOURNAL_PATH}/${encodePathSegment(journalPublicId)}/reverse`,
} as const;

// =============================================================================
// Periods
// =============================================================================

const PERIOD_PATH = `${ACCOUNTING_ROOT}/periods`;

export const ADMIN_ACCOUNTING_PERIOD_ENDPOINTS = {
  collection: PERIOD_PATH,

  byPublicId: (publicId: string): string =>
    `${PERIOD_PATH}/${encodePathSegment(publicId)}`,

  close: (publicId: string): string =>
    `${PERIOD_PATH}/${encodePathSegment(publicId)}/close`,
} as const;

// =============================================================================
// Reports
// =============================================================================

const REPORT_PATH = `${ACCOUNTING_ROOT}/reports`;

export const ADMIN_ACCOUNTING_REPORT_ENDPOINTS = {
  trialBalance: (query?: URLSearchParams): string =>
    appendQuery(`${REPORT_PATH}/trial-balance`, query),

  generalLedger: (query?: URLSearchParams): string =>
    appendQuery(`${REPORT_PATH}/general-ledger`, query),

  journalRegister: (query?: URLSearchParams): string =>
    appendQuery(`${REPORT_PATH}/journal-register`, query),

  incomeStatement: (query?: URLSearchParams): string =>
    appendQuery(`${REPORT_PATH}/income-statement`, query),

  balanceSheet: (query?: URLSearchParams): string =>
    appendQuery(`${REPORT_PATH}/balance-sheet`, query),
} as const;

// =============================================================================
// Query Helper
// =============================================================================

export const adminAccountingEndpointQuery = {
  append: appendQuery,
} as const;
