
import {
  AdminOtpChallengePurpose,
  AdminOtpChallengeStatus,
} from '../models/admin-otp-challenge.enums';

import type {
  AdminOtpChallenge,
  AdminOtpChallengeResponse,
} from '../models/admin-otp-challenge.model';

/**
 * Maps one backend OTP Challenge response into the frontend model.
 */
export function mapAdminOtpChallenge(
  response: AdminOtpChallengeResponse,
): AdminOtpChallenge {
  return {
    publicId: response.publicId,
    identityPublicId: response.identityPublicId,

    purpose: response.purpose as AdminOtpChallengePurpose,
    status: response.status as AdminOtpChallengeStatus,

    attempts: response.attempts,
    maxAttempts: response.maxAttempts,
    attemptsRemaining: response.attemptsRemaining,

    expiresAt: response.expiresAt,
    verifiedAt: response.verifiedAt ?? undefined,

    createdAt: response.createdAt,
    updatedAt: response.updatedAt,
  };
}

/**
 * Maps multiple backend OTP Challenge responses.
 */
export function mapAdminOtpChallenges(
  responses: readonly AdminOtpChallengeResponse[],
): AdminOtpChallenge[] {
  return responses.map(mapAdminOtpChallenge);
}
