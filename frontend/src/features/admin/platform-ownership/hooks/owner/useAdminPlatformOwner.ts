
'use client';

import { useQuery } from '@tanstack/react-query';

import { adminPlatformOwnershipApiFacade } from '../../api';
import { adminPlatformOwnershipQueryKeys } from '../../api';

/**
 * Retrieves the current platform owner.
 */
export function useAdminPlatformOwner() {
  return useQuery({
    queryKey: adminPlatformOwnershipQueryKeys.owner(),

    queryFn: () => adminPlatformOwnershipApiFacade.getOwner(),

    staleTime: 60_000,

    refetchOnWindowFocus: true,
  });
}
