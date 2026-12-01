
import type {
  AdminAccountingCurrency,
  AdminAccountingDateRange,
} from './admin-accounting.enums';

// =============================================================================
// Report Types
// =============================================================================

export type AdminAccountingReportType =
  | 'TRIAL_BALANCE'
  | 'GENERAL_LEDGER'
  | 'INCOME_STATEMENT'
  | 'BALANCE_SHEET'
  | 'JOURNAL_REGISTER';

// =============================================================================
// Report Query
// =============================================================================

/**
 * Shared report request and filter state.
 *
 * Backend-supported reports:
 * - Trial Balance;
 * - General Ledger;
 * - Income Statement;
 * - Balance Sheet;
 * - Journal Register.
 *
 * Report-specific requirements:
 * - Trial Balance and Balance Sheet use asOfDate.
 * - General Ledger requires accountPublicId.
 * - Journal Register requires page and pageSize.
 * - Date-range reports support entryDateFrom and entryDateTo.
 *
 * Currency and period filters are optional.
 *
 * This interface represents frontend report state.
 * Report-specific API query serialization belongs to the API integration
 * boundary.
 */
export interface AdminAccountingReportQuery {
  readonly reportType: AdminAccountingReportType;

  readonly asOfDate?: string;

  readonly dateRange?: AdminAccountingDateRange;

  readonly accountPublicId?: string;

  readonly periodPublicId?: string;

  readonly currency?: AdminAccountingCurrency;

  readonly page?: number;

  readonly pageSize?: number;
}

// =============================================================================
// Report Definition
// =============================================================================

export interface AdminAccountingReportDefinition {
  readonly type: AdminAccountingReportType;

  readonly label: string;

  readonly description: string;

  readonly isAvailable: boolean;
}
