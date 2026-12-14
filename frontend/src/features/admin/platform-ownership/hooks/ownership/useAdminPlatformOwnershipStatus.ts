
'use client';

import { useQuery } from '@tanstack/react-query';

import { adminPlatformOwnershipApiFacade } from '../../api';
import { adminPlatformOwnershipQueryKeys } from '../../api';

/**
 * Retrieves ownership status and summary counters.
 */
export function useAdminPlatformOwnershipStatus() {
  return useQuery({
    queryKey: adminPlatformOwnershipQueryKeys.status(),

    queryFn: () => adminPlatformOwnershipApiFacade.getStatus(),

    staleTime: 30_000,

    refetchOnWindowFocus: true,
  });
}
