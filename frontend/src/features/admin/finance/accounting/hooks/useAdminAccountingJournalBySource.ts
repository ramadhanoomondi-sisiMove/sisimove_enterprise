// -----------------------------------------------------------------------------
// sisiMove Admin — Accounting Journal By Source Hook
// -----------------------------------------------------------------------------
// The caller supplies the exact backend source-query parameter names.
// -----------------------------------------------------------------------------

import { useQuery } from '@tanstack/react-query';

import { adminAccountingJournalsApi } from '../api';
import type {
  AdminAccountingJournal,
} from '../models/admin-accounting-journal.model';

import { adminAccountingJournalKeys } from './useAdminAccountingJournals';

export function useAdminAccountingJournalBySource(
  query: URLSearchParams | undefined,
) {
  const queryString = query?.toString() ?? '';
  const requestQuery = queryString
    ? new URLSearchParams(queryString)
    : undefined;

  return useQuery<readonly AdminAccountingJournal[]>({
    queryKey: requestQuery
      ? adminAccountingJournalKeys.source(queryString)
      : [
          ...adminAccountingJournalKeys.sources(),
          'missing-source-query',
        ],

    queryFn: () =>
      adminAccountingJournalsApi.getBySource<
        readonly AdminAccountingJournal[]
      >(requestQuery as URLSearchParams),

    enabled: Boolean(requestQuery && requestQuery.size > 0),
  });
}