
// -----------------------------------------------------------------------------
// sisiMove Admin — OTP Challenges API
// -----------------------------------------------------------------------------
//
// Authenticated HTTP adapter for OTP Challenge inspection.
//
// Responsibilities:
// - Execute authenticated OTP Challenge API requests.
// - Keep endpoint paths out of feature hooks and UI components.
// - Validate public identifiers before making detail requests.
// - Map backend responses into AdminOtpChallenge models.
// - Preserve the backend request and response contract.
//
// Non-responsibilities:
// - OTP generation or verification.
// - OTP lifecycle management.
// - Authentication session management.
// - Permission enforcement.
// - Frontend filtering and pagination.
//
// IMPORTANT:
// GET /otp-challenges/active returns active OTP challenges.
// GET /otp-challenges/:publicId retrieves one challenge.
//
// The backend does not expose a global administrative collection endpoint.
// -----------------------------------------------------------------------------

import { authenticatedApiClient } from '@/features/authentication/http/authenticated-api-client';

import {
  mapAdminOtpChallenge,
  mapAdminOtpChallenges,
} from '../mappers';

import type {
  AdminOtpChallenge,
  AdminOtpChallengeResponse,
} from '../models';

import { ADMIN_OTP_CHALLENGES_ENDPOINTS } from './admin-otp-challenges.endpoints';

// =============================================================================
// API
// =============================================================================

export class AdminOtpChallengesApi {
  // ===========================================================================
  // Queries
  // ===========================================================================

  /**
   * GET /otp-challenges/active
   *
   * Returns active OTP challenges available to the authenticated
   * administrator.
   *
   * Requires:
   * - admin:read
   */
  public async getActiveOtpChallenges(): Promise<
    readonly AdminOtpChallenge[]
  > {
    const response =
      await authenticatedApiClient.get<AdminOtpChallengeResponse[]>(
        ADMIN_OTP_CHALLENGES_ENDPOINTS.ACTIVE,
      );

    return mapAdminOtpChallenges(response);
  }

  /**
   * GET /otp-challenges/:publicId
   *
   * Retrieves one OTP challenge by its public identifier.
   *
   * Returns null when the backend does not find the challenge.
   *
   * Requires:
   * - admin:read
   *
   * IMPORTANT:
   * An empty public ID must never produce an HTTP request.
   */
  public async getOtpChallenge(
    publicId: string,
  ): Promise<AdminOtpChallenge | null> {
    const normalizedPublicId = publicId.trim();

    if (!normalizedPublicId) {
      throw new Error(
        'Cannot retrieve an OTP Challenge without a valid public ID.',
      );
    }

    const endpoint =
      ADMIN_OTP_CHALLENGES_ENDPOINTS.DETAIL(normalizedPublicId);

    const response =
      await authenticatedApiClient.get<AdminOtpChallengeResponse | null>(
        endpoint,
      );

    return response
      ? mapAdminOtpChallenge(response)
      : null;
  }
}

// =============================================================================
// Shared Instance
// =============================================================================

export const adminOtpChallengesApi = new AdminOtpChallengesApi();
