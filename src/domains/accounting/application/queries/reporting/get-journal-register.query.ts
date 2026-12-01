// -----------------------------------------------------------------------------
// Accounting — Get Journal Register Query
// -----------------------------------------------------------------------------
//
// Application query for retrieving the Accounting Journal Register.
//
// The query represents the application-level intent:
//
//     Get Journal Register
//
// The query handler is responsible for retrieving journal records through
// AccountingReportReadRepository.
//
// Reporting semantics:
//
// - AccountingJournalEntry.entryDate is the authoritative reporting date;
// - entryDateFrom is an inclusive lower date boundary;
// - entryDateTo is an inclusive upper date boundary;
// - currency filtering is optional;
// - different currencies must never be combined;
// - periodPublicId adds an Accounting Period membership filter;
// - pagination applies to the matching journal records.
//
// This query does NOT:
//
// - access Prisma;
// - access infrastructure directly;
// - retrieve journal aggregates;
// - calculate journal totals;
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

export class GetJournalRegisterQuery
  implements
    Query,
    AccountingReportDateRange,
    AccountingReportFilters,
    AccountingReportPagination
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

export default GetJournalRegisterQuery;
