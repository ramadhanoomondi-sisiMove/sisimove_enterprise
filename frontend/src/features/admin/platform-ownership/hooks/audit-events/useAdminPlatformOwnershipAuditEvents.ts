
'use client';

import { useQuery } from '@tanstack/react-query';

import { adminPlatformOwnershipApiFacade } from '../../api';
import { adminPlatformOwnershipQueryKeys } from '../../api';

/**
 * Retrieves the immutable platform ownership audit history.
 */
export function useAdminPlatformOwnershipAuditEvents() {
  return useQuery({
    queryKey: adminPlatformOwnershipQueryKeys.auditEventList(),

    queryFn: () => adminPlatformOwnershipApiFacade.getAuditEvents(),

    staleTime: 60_000,

    refetchOnWindowFocus: true,
  });
}
