
 // -----------------------------------------------------------------------------
 // sisiMove Admin — OTP Challenges Query Hook
 // -----------------------------------------------------------------------------
 //
 // Responsibilities:
 // - Retrieve active OTP Challenges through the authenticated API.
 // - Define shared OTP Challenge query keys.
 // - Expose loading, error and refetch states.
 //
 // Architecture:
 // - API communication remains in adminOtpChallengesApi.
 // - TanStack Query manages server data and caching.
 // - Frontend filtering and pagination remain client-side.
 //
 // IMPORTANT:
 // GET /otp-challenges/active is the available admin directory endpoint.
 // The backend does not expose a global historical collection endpoint.
 //
 // Authorization:
 // - JwtAuthGuard
 // - PermissionsGuard
 // - admin:read
 //
 // -----------------------------------------------------------------------------

import { useQuery } from '@tanstack/react-query';

import { adminOtpChallengesApi } from '../api';

import type { AdminOtpChallenge } from '../models/admin-otp-challenge.model';

// =============================================================================
// Query Keys
// =============================================================================

export const adminOtpChallengeKeys = {
  all: ['admin', 'otp-challenges'] as const,

  active: () =>
    [...adminOtpChallengeKeys.all, 'active'] as const,

  details: () =>
    [...adminOtpChallengeKeys.all, 'detail'] as const,

  detail: (publicId: string) =>
    [
      ...adminOtpChallengeKeys.details(),
      publicId.trim(),
    ] as const,
};

// =============================================================================
// Query Hook
// =============================================================================

/**
 * Retrieve active OTP Challenges.
 *
 * Endpoint:
 * GET /otp-challenges/active
 *
 * Requires:
 * - admin:read
 *
 * Note:
 * This endpoint returns active challenges only.
 * Historical challenges are not available through a collection endpoint.
 */
export function useAdminOtpChallenges() {
  const query = useQuery({
    queryKey: adminOtpChallengeKeys.active(),

    queryFn: (): Promise<readonly AdminOtpChallenge[]> =>
      adminOtpChallengesApi.getActiveOtpChallenges(),

    staleTime: 30_000,
  });

  return {
    challenges: query.data ?? [],

    query,

    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    error: query.error,

    refetch: query.refetch,
  };
}
