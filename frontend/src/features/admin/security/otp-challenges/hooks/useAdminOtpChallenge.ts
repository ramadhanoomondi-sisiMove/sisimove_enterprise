
// -----------------------------------------------------------------------------
// sisiMove Admin — OTP Challenge Detail Hook
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Fetch one OTP Challenge by public ID.
// - Prevent requests when the public ID is missing.
// - Expose OTP Challenge loading, error and refetch states.
//
// Architecture:
// - API access remains in adminOtpChallengesApi.
// - TanStack Query manages server data and caching.
// - Query keys are shared with useAdminOtpChallenges.
//
// -----------------------------------------------------------------------------

import { useQuery } from '@tanstack/react-query';

import { adminOtpChallengesApi } from '../api';

import {
  adminOtpChallengeKeys,
} from './useAdminOtpChallenges';

// =============================================================================
// Query Hook
// =============================================================================

export function useAdminOtpChallenge(
  challengePublicId: string | undefined,
) {
  const publicId = challengePublicId?.trim() ?? '';

  const query = useQuery({
    queryKey: publicId
      ? adminOtpChallengeKeys.detail(publicId)
      : [
          ...adminOtpChallengeKeys.details(),
          'missing-public-id',
        ],

    queryFn: async () => {
      const challenge =
        await adminOtpChallengesApi.getOtpChallenge(publicId);

      if (!challenge) {
        throw new Error(
          `OTP Challenge "${publicId}" was not found.`,
        );
      }

      return challenge;
    },

    enabled: publicId.length > 0,
  });

  return {
    challenge: query.data,

    query,

    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    error: query.error,

    refetch: query.refetch,
  };
}
