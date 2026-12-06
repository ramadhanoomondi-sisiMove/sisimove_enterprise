
// -----------------------------------------------------------------------------
// sisiMove Admin — OTP Challenge Detail Query Hook
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Retrieve one OTP Challenge by public ID.
// - Reuse the shared OTP Challenge query keys.
// - Expose loading, error, success and refetch states.
//
// IMPORTANT:
// - Never issue an HTTP request without a valid public ID.
// - Manual refetch must also respect public ID validation.
// - The backend does not expose an empty-ID detail endpoint.
// -----------------------------------------------------------------------------

import { useQuery } from '@tanstack/react-query';

import { adminOtpChallengesApi } from '../api';

import { adminOtpChallengeKeys } from './useAdminOtpChallenges';

import type { AdminOtpChallenge } from '../models/admin-otp-challenge.model';

// =============================================================================
// Query Hook
// =============================================================================

export function useAdminOtpChallenge(
  challengePublicId: string | undefined,
) {
  const publicId = challengePublicId?.trim() ?? '';

  const isEnabled = publicId.length > 0;

  const query = useQuery({
    queryKey: isEnabled
      ? adminOtpChallengeKeys.detail(publicId)
      : [...adminOtpChallengeKeys.details(), 'missing-public-id'],

    queryFn: async (): Promise<AdminOtpChallenge> => {
      if (!isEnabled) {
        throw new Error(
          'A valid OTP Challenge public ID is required.',
        );
      }

      const challenge =
        await adminOtpChallengesApi.getOtpChallenge(publicId);

      if (challenge === null) {
        throw new Error(
          `OTP Challenge "${publicId}" was not found.`,
        );
      }

      return challenge;
    },

    enabled: isEnabled,
  });

  return {
    challenge: query.data ?? null,

    query,

    isEnabled,
    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isSuccess: query.isSuccess,
    isError: query.isError,
    error: query.error,

    refetch: query.refetch,
  };
}
