import type {
  AdminAccountingOverview,
} from '../models/admin-accounting-overview.model';

import type {
  AdminAccountingAccount,
} from '../models/admin-accounting-account.model';

import type {
  AdminAccountingJournal,
} from '../models/admin-accounting-journal.model';

import type {
  AdminAccountingPeriod,
} from '../models/admin-accounting-period.model';

import { AdminAccountingAccountMapper } from './admin-accounting-account.mapper';

import { AdminAccountingJournalMapper } from './admin-accounting-journal.mapper';

import { AdminAccountingPeriodMapper } from './admin-accounting-period.mapper';

/**
 * Maps the assembled Accounting Overview read model.
 *
 * The source must provide authoritative summary values.
 *
 * This mapper does not:
 * - Calculate accounting balances.
 * - Derive revenue from collections.
 * - Calculate journal counts from incomplete datasets.
 * - Infer the current accounting period.
 * - Generate synthetic dashboard metrics.
 */
export class AdminAccountingOverviewMapper {
  /**
   * Maps an assembled overview response.
   */
  public static fromResponse(
    response: AdminAccountingOverview,
  ): AdminAccountingOverview {
    const currentPeriod: AdminAccountingPeriod | null =
      response.currentPeriod !== null
        ? AdminAccountingPeriodMapper.fromResponse(
            response.currentPeriod,
          )
        : null;

    const recentJournals: readonly AdminAccountingJournal[] =
      AdminAccountingJournalMapper.fromResponses(
        response.recentJournals,
      );

    const accountHighlights: readonly AdminAccountingAccount[] =
      AdminAccountingAccountMapper.fromResponses(
        response.accountHighlights,
      );

    return {
      currency: response.currency,

      accountSummary: {
        total: response.accountSummary.total,
        active: response.accountSummary.active,
      },

      journalSummary: {
        yearToDate: response.journalSummary.yearToDate,
        posted: response.journalSummary.posted,
        draft: response.journalSummary.draft,
        reversed: response.journalSummary.reversed,
      },

      currentPeriod,

      trialBalance:
        response.trialBalance !== null
          ? {
              totalDebits: response.trialBalance.totalDebits,
              totalCredits: response.trialBalance.totalCredits,
              difference: response.trialBalance.difference,
              isBalanced: response.trialBalance.isBalanced,
            }
          : null,

      recentJournals,
      accountHighlights,

      generatedAt: response.generatedAt,
    };
  }
}

export default AdminAccountingOverviewMapper;