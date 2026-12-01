// -----------------------------------------------------------------------------
// Accounting — Get Trial Balance Query
// -----------------------------------------------------------------------------
//
// Application query for retrieving the Accounting Trial Balance.
//
// The query represents the application-level intent:
//
//     Get Trial Balance
//
// The query handler is responsible for retrieving the Trial Balance through
// AccountingReportReadRepository and coordinating report calculation.
//
// Reporting semantics:
//
// - asOfDate defines the inclusive reporting cutoff;
// - AccountingJournalEntry.entryDate is the authoritative reporting date;
// - currency filtering is optional;
// - different currencies must never be combined;
// - periodPublicId adds an Accounting Period membership filter.
//
// This query does NOT:
//
// - access Prisma;
// - access infrastructure directly;
// - retrieve accounts or journal entries;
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

import type {
  AccountingReportCurrencyFilter,
  AccountingReportPeriodFilter,
} from '../../reporting/contracts/accounting-report-filters';

// =============================================================================
// Query
// =============================================================================

export class GetTrialBalanceQuery
  implements Query, AccountingReportCurrencyFilter, AccountingReportPeriodFilter
{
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

export default GetTrialBalanceQuery;
