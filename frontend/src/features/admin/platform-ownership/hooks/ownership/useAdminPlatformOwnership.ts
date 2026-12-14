
'use client';

import { useQuery } from '@tanstack/react-query';

import { adminPlatformOwnershipApiFacade } from '../../api';
import { adminPlatformOwnershipQueryKeys } from '../../api';

/**
 * Retrieves the complete platform ownership aggregate.
 */
export function useAdminPlatformOwnership() {
  return useQuery({
    queryKey: adminPlatformOwnershipQueryKeys.ownership(),

    queryFn: () => adminPlatformOwnershipApiFacade.getOwnership(),

    staleTime: 60_000,

    refetchOnWindowFocus: true,
  });
}
