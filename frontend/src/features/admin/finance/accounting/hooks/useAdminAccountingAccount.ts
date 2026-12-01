// -----------------------------------------------------------------------------
// sisiMove Admin — Single Accounting Account Hook
// -----------------------------------------------------------------------------

import { useQuery } from '@tanstack/react-query';

import { adminAccountingAccountsApi } from '../api';
import { adminAccountingAccountKeys } from './useAdminAccountingAccounts';

export function useAdminAccountingAccount(
  accountPublicId: string | undefined,
) {
  const publicId = accountPublicId?.trim() ?? '';

  return useQuery({
    queryKey: publicId
      ? adminAccountingAccountKeys.detail(publicId)
      : [
          ...adminAccountingAccountKeys.details(),
          'missing-public-id',
        ],

    queryFn: () =>
      adminAccountingAccountsApi.getByPublicId(publicId),

    enabled: publicId.length > 0,
  });
}