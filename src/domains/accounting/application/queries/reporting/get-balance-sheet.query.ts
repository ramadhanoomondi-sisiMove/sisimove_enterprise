// -----------------------------------------------------------------------------
// Accounting — Get Balance Sheet Query
// -----------------------------------------------------------------------------
//
// Application query for retrieving the Accounting Balance Sheet.
//
// The query represents the application-level intent:
//
//     Get Balance Sheet
//
// The query handler is responsible for retrieving account reporting data
// through AccountingReportReadRepository and coordinating report calculation.
//
// Reporting semantics:
//
// - asOfDate defines the inclusive reporting cutoff;
// - AccountingJournalEntry.entryDate is the authoritative reporting date;
// - currency filtering is optional;
// - different currencies must never be combined;
// - periodPublicId adds an Accounting Period membership filter.
//
// Financial statement scope:
//
// - reports asset accounts;
// - reports liability accounts;
// - reports equity accounts;
// - includes effective posted journal activity as of the cutoff;
// - excludes activity from journals reversed on or before the cutoff;
// - preserves separate currency sections when currency is omitted.
//
// This query does NOT:
//
// - access Prisma;
// - access infrastructure directly;
// - retrieve journal entries;
// - calculate account balances;
// - mutate accounting records;
// - perform authorization checks;
// - publish domain events.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Foundation
// -----------------------------------------------------------------------------

import type { Query } from '../../../../../foundation/kernel/application/query';

// -----------------------------------------------------------------------------
// Accounting — Reporting Contracts
// -----------------------------------------------------------------------------

import type { AccountingReportFilters } from '../../reporting/contracts/accounting-report-filters';

// =============================================================================
// Query
// =============================================================================

export class GetBalanceSheetQuery implements Query, AccountingReportFilters {
  public constructor(
    /**
     * Inclusive reporting cutoff date.
     *
     * Reporting activity is evaluated using
     * AccountingJournalEntry.entryDate.
     */
    public readonly asOfDate: Date,

    /**
     * Optional ISO-style three-letter currency code.
     *
     * When omitted, reporting must preserve separate currency sections.
     */
    public readonly currency?: string,

    /**
     * Optional public identity of an assigned Accounting Period.
     *
     * This is an additional journal-membership filter.
     */
    public readonly periodPublicId?: string,
  ) {}
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default GetBalanceSheetQuery;
