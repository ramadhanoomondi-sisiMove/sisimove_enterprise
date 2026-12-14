
'use client';

import { useQuery } from '@tanstack/react-query';

import { adminPlatformOwnershipApiFacade } from '../../api';
import { adminPlatformOwnershipQueryKeys } from '../../api';

/**
 * Retrieves all platform ownership change requests.
 */
export function useAdminPlatformOwnershipChangeRequests() {
  return useQuery({
    queryKey: adminPlatformOwnershipQueryKeys.changeRequestList(),

    queryFn: () => adminPlatformOwnershipApiFacade.getChangeRequests(),

    staleTime: 30_000,

    refetchOnWindowFocus: true,
  });
}
