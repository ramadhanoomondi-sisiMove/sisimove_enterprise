
'use client';

import { useQuery } from '@tanstack/react-query';

import { adminPlatformOwnershipApiFacade } from '../../api';
import { adminPlatformOwnershipQueryKeys } from '../../api';

/**
 * Retrieves one ownership change request.
 *
 * The query remains disabled until a valid public ID is supplied.
 */
export function useAdminPlatformOwnershipChangeRequest(
  publicId?: string | null,
) {
  return useQuery({
    queryKey: adminPlatformOwnershipQueryKeys.changeRequestDetail(
      publicId ?? '',
    ),

    queryFn: () => {
      if (!publicId) {
        throw new Error(
          'An ownership change request public ID is required.',
        );
      }

      return adminPlatformOwnershipApiFacade.getChangeRequest(publicId);
    },

    enabled: Boolean(publicId),

    staleTime: 30_000,

    refetchOnWindowFocus: true,
  });
}
