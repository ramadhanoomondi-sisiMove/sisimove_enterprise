// -----------------------------------------------------------------------------
// Accounting — Get Income Statement Query
// -----------------------------------------------------------------------------
//
// Application query for retrieving the Accounting Income Statement.
//
// The query represents the application-level intent:
//
//     Get Income Statement
//
// The query handler is responsible for retrieving account reporting data
// through AccountingReportReadRepository and coordinating report calculation.
//
// Reporting semantics:
//
// - AccountingJournalEntry.entryDate is the authoritative reporting date;
// - entryDateFrom is an inclusive lower date boundary;
// - entryDateTo is an inclusive upper date boundary;
// - currency filtering is optional;
// - different currencies must never be combined;
// - periodPublicId adds an Accounting Period membership filter.
//
// Financial statement scope:
//
// - reports revenue and expense accounts;
// - reports activity within the requested entry-date range;
// - preserves separate currency sections when currency is omitted.
//
// This query does NOT:
//
// - access Prisma;
// - access infrastructure directly;
// - retrieve journal entries;
// - calculate revenue or expense totals;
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

import type { AccountingReportDateRange } from '../../reporting/contracts/accounting-report-date-range';

import type { AccountingReportFilters } from '../../reporting/contracts/accounting-report-filters';

// =============================================================================
// Query
// =============================================================================

export class GetIncomeStatementQuery
  implements Query, AccountingReportDateRange, AccountingReportFilters
{
  public constructor(
    /**
     * Inclusive lower bound for AccountingJournalEntry.entryDate.
     */
    public readonly entryDateFrom?: Date,

    /**
     * Inclusive upper bound for AccountingJournalEntry.entryDate.
     */
    public readonly entryDateTo?: Date,

    /**
     * Optional ISO-style three-letter currency code.
     *
     * When omitted, reporting must preserve separate currency sections.
     */
    public readonly currency?: string,

    /**
     * Optional public identity of an assigned Accounting Period.
     */
    public readonly periodPublicId?: string,
  ) {}
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default GetIncomeStatementQuery;
