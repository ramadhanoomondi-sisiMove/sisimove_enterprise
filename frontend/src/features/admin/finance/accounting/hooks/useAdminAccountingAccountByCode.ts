// -----------------------------------------------------------------------------
// sisiMove Admin — Accounting Account By Code Hook
// -----------------------------------------------------------------------------

import { useQuery } from '@tanstack/react-query';

import { adminAccountingAccountsApi } from '../api';
import { adminAccountingAccountKeys } from './useAdminAccountingAccounts';

export function useAdminAccountingAccountByCode(
  accountCode: string | undefined,
) {
  const code = accountCode?.trim() ?? '';
  const normalizedCode = code.toUpperCase();

  return useQuery({
    queryKey: normalizedCode
      ? adminAccountingAccountKeys.code(normalizedCode)
      : [
          ...adminAccountingAccountKeys.codes(),
          'missing-code',
        ],

    queryFn: () =>
      adminAccountingAccountsApi.getByCode(code),

    enabled: code.length > 0,
  });
}