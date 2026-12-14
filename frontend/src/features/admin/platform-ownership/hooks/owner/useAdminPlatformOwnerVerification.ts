
'use client';

import { useAdminPlatformOwner } from './useAdminPlatformOwner';

/**
 * Frontend owner identity comparison.
 *
 * This is not an authorization mechanism. Protected operations must
 * always be authorized by the backend.
 */
export function useAdminPlatformOwnerVerification(
  identityPublicId?: string | null,
) {
  const ownerQuery = useAdminPlatformOwner();

  const isCurrentUserPlatformOwner =
    Boolean(identityPublicId) &&
    ownerQuery.data?.ownerIdentityPublicId === identityPublicId;

  return {
    ...ownerQuery,

    isCurrentUserPlatformOwner,

    isOwnerVerificationLoading: ownerQuery.isPending,

    isOwnerVerificationSuccessful:
      ownerQuery.isSuccess && Boolean(identityPublicId),

    isOwnerVerificationFailed: ownerQuery.isError,
  };
}
