// -----------------------------------------------------------------------------
// sisiMove Admin — Accounting Journals Collection Hook
// -----------------------------------------------------------------------------

import { useQuery } from '@tanstack/react-query';

import { adminAccountingJournalsApi } from '../api';
import type {
  AdminAccountingJournal,
} from '../models/admin-accounting-journal.model';

// -----------------------------------------------------------------------------
// Query Keys
// -----------------------------------------------------------------------------

export const adminAccountingJournalKeys = {
  all: ['admin', 'accounting', 'journals'] as const,

  lists: () => [...adminAccountingJournalKeys.all, 'list'] as const,

  list: (query?: URLSearchParams) =>
    [...adminAccountingJournalKeys.lists(), query?.toString() ?? ''] as const,

  details: () => [...adminAccountingJournalKeys.all, 'detail'] as const,

  detail: (publicId: string) =>
    [...adminAccountingJournalKeys.details(), publicId.trim()] as const,

  sources: () => [...adminAccountingJournalKeys.all, 'source'] as const,

  source: (query: string) =>
    [...adminAccountingJournalKeys.sources(), query] as const,
};

// -----------------------------------------------------------------------------
// Collection
// -----------------------------------------------------------------------------

export function useAdminAccountingJournals(
  query?: URLSearchParams,
) {
  const queryString = query?.toString() ?? '';

  const requestQuery = queryString
    ? new URLSearchParams(queryString)
    : undefined;

  const result = useQuery<readonly AdminAccountingJournal[]>({
    queryKey: adminAccountingJournalKeys.list(requestQuery),

    queryFn: () =>
      adminAccountingJournalsApi.getAll<
        readonly AdminAccountingJournal[]
      >(requestQuery),
  });

  return {
    journals: result.data ?? [],
    query: result,
    isLoading: result.isPending,
    isFetching: result.isFetching,
    isError: result.isError,
    error: result.error,
    refetch: result.refetch,
  };
}