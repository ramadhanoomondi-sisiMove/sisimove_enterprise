
// -----------------------------------------------------------------------------
// sisiMove Admin — OTP Challenges API Endpoints
// -----------------------------------------------------------------------------
//
// Central endpoint definitions for OTP Challenge inspection.
//
// These paths reflect the existing OtpChallengesController contract.
//
// Admin queries:
// - GET /otp-challenges/active
// - GET /otp-challenges/:publicId
//
// There is no global collection endpoint or admin lifecycle command.
// -----------------------------------------------------------------------------

const OTP_CHALLENGES_BASE_PATH = '/otp-challenges';

export const ADMIN_OTP_CHALLENGES_ENDPOINTS = {
  // ---------------------------------------------------------------------------
  // Queries
  // ---------------------------------------------------------------------------

  ACTIVE: `${OTP_CHALLENGES_BASE_PATH}/active`,

  DETAIL: (publicId: string): string =>
    `${OTP_CHALLENGES_BASE_PATH}/${encodeURIComponent(publicId)}`,
} as const;
