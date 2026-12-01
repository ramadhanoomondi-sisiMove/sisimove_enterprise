// -----------------------------------------------------------------------------
// Accounting — Get General Ledger Query
// -----------------------------------------------------------------------------
//
// Application query for retrieving an account's General Ledger.
//
// The query represents the application-level intent:
//
//     Get General Ledger
//
// The query handler is responsible for retrieving ledger transactions through
// AccountingReportReadRepository and coordinating report calculation.
//
// Reporting semantics:
//
// - accountPublicId identifies the account being reported;
// - AccountingJournalEntry.entryDate is the authoritative reporting date;
// - entryDateFrom is an inclusive lower date boundary;
// - entryDateTo is an inclusive upper date boundary;
// - currency filtering is optional;
// - different currencies must never be combined;
// - periodPublicId adds an Accounting Period membership filter;
// - pagination applies to the returned ledger transactions.
//
// This query does NOT:
//
// - access Prisma;
// - access infrastructure directly;
// - retrieve journal entries;
// - calculate running balances;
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

import type { AccountingReportPagination } from '../../reporting/contracts/accounting-report-pagination';

// =============================================================================
// Query
// =============================================================================

export class GetGeneralLedgerQuery
  implements
    Query,
    AccountingReportDateRange,
    AccountingReportFilters,
    AccountingReportPagination
{
  public constructor(
    /**
     * Public identity of the Accounting Account.
     */
    public readonly accountPublicId: string,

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

    /**
     * One-based page number.
     */
    public readonly page: number = 1,

    /**
     * Maximum number of records returned per page.
     */
    public readonly pageSize: number = 25,
  ) {}
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default GetGeneralLedgerQuery;
