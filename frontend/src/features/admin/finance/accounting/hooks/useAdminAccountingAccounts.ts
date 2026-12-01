// -----------------------------------------------------------------------------
// sisiMove Admin — Accounting Accounts Collection Hook
// -----------------------------------------------------------------------------

import { useQuery } from '@tanstack/react-query';

import { adminAccountingAccountsApi } from '../api';
import type { AdminAccountingAccount } from '../models/admin-accounting-account.model';

// -----------------------------------------------------------------------------
// Query Keys
// -----------------------------------------------------------------------------

export const adminAccountingAccountKeys = {
  all: ['admin', 'accounting', 'accounts'] as const,

  lists: () => [...adminAccountingAccountKeys.all, 'list'] as const,

  list: (query?: URLSearchParams) =>
    [...adminAccountingAccountKeys.lists(), query?.toString() ?? ''] as const,

  details: () => [...adminAccountingAccountKeys.all, 'detail'] as const,

  detail: (publicId: string) =>
    [...adminAccountingAccountKeys.details(), publicId.trim()] as const,

  codes: () => [...adminAccountingAccountKeys.all, 'code'] as const,

  code: (code: string) =>
    [...adminAccountingAccountKeys.codes(), code.trim().toUpperCase()] as const,
};

// -----------------------------------------------------------------------------
// Collection
// -----------------------------------------------------------------------------

export function useAdminAccountingAccounts(query?: URLSearchParams) {
  const queryString = query?.toString() ?? '';

  const requestQuery = queryString
    ? new URLSearchParams(queryString)
    : undefined;

  const result = useQuery<readonly AdminAccountingAccount[]>({
    queryKey: adminAccountingAccountKeys.list(
      requestQuery,
    ),
    queryFn: () =>
      adminAccountingAccountsApi.getAll<
        readonly AdminAccountingAccount[]
      >(requestQuery),
  });

  return {
    accounts: result.data ?? [],
    query: result,
    isLoading: result.isPending,
    isFetching: result.isFetching,
    isError: result.isError,
    error: result.error,
    refetch: result.refetch,
  };
}