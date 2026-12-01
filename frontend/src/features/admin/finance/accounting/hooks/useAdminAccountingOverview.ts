// -----------------------------------------------------------------------------
// sisiMove Admin — Accounting Overview Hook
// -----------------------------------------------------------------------------
// Composes confirmed Accounting resource queries.
// This is not a separate backend overview endpoint and does not calculate
// accounting balances or financial statements.
// -----------------------------------------------------------------------------

import { useAdminAccountingAccounts } from './useAdminAccountingAccounts';
import { useAdminAccountingJournals } from './useAdminAccountingJournals';
import { useAdminAccountingPeriods } from './useAdminAccountingPeriods';

export function useAdminAccountingOverview() {
  const accountsQuery = useAdminAccountingAccounts();
  const journalsQuery = useAdminAccountingJournals();
  const periodsQuery = useAdminAccountingPeriods();

  const isLoading =
    accountsQuery.isLoading ||
    journalsQuery.isLoading ||
    periodsQuery.isLoading;

  const isFetching =
    accountsQuery.isFetching ||
    journalsQuery.isFetching ||
    periodsQuery.isFetching;

  const isError =
    accountsQuery.isError ||
    journalsQuery.isError ||
    periodsQuery.isError;

  const errors = [
    accountsQuery.error,
    journalsQuery.error,
    periodsQuery.error,
  ].filter(Boolean);

  return {
    accounts: accountsQuery.accounts,
    journals: journalsQuery.journals,
    periods: periodsQuery.periods,

    counts: {
      accounts: accountsQuery.accounts.length,
      journals: journalsQuery.journals.length,
      periods: periodsQuery.periods.length,
    },

    queries: {
      accounts: accountsQuery.query,
      journals: journalsQuery.query,
      periods: periodsQuery.query,
    },

    isLoading,
    isFetching,
    isError,
    errors,

    refetchAll: () =>
      Promise.all([
        accountsQuery.refetch(),
        journalsQuery.refetch(),
        periodsQuery.refetch(),
      ]),
  };
}