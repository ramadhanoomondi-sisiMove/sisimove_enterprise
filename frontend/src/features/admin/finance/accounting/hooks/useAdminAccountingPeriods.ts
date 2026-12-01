// -----------------------------------------------------------------------------
// sisiMove Admin — Accounting Periods Collection Hook
// -----------------------------------------------------------------------------

import { useQuery } from '@tanstack/react-query';

import { adminAccountingPeriodsApi } from '../api';
import type {
  AdminAccountingPeriod,
} from '../models/admin-accounting-period.model';

// -----------------------------------------------------------------------------
// Query Keys
// -----------------------------------------------------------------------------

export const adminAccountingPeriodKeys = {
  all: ['admin', 'accounting', 'periods'] as const,

  lists: () => [...adminAccountingPeriodKeys.all, 'list'] as const,

  list: (query?: URLSearchParams) =>
    [...adminAccountingPeriodKeys.lists(), query?.toString() ?? ''] as const,

  details: () => [...adminAccountingPeriodKeys.all, 'detail'] as const,

  detail: (publicId: string) =>
    [...adminAccountingPeriodKeys.details(), publicId.trim()] as const,
};

// -----------------------------------------------------------------------------
// Collection
// -----------------------------------------------------------------------------

export function useAdminAccountingPeriods(
  query?: URLSearchParams,
) {
  const queryString = query?.toString() ?? '';

  const requestQuery = queryString
    ? new URLSearchParams(queryString)
    : undefined;

  const result = useQuery<readonly AdminAccountingPeriod[]>({
    queryKey: adminAccountingPeriodKeys.list(requestQuery),

    queryFn: () =>
      adminAccountingPeriodsApi.getAll<
        readonly AdminAccountingPeriod[]
      >(requestQuery),
  });

  return {
    periods: result.data ?? [],
    query: result,
    isLoading: result.isPending,
    isFetching: result.isFetching,
    isError: result.isError,
    error: result.error,
    refetch: result.refetch,
  };
}