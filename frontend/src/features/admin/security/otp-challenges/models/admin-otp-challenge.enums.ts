// -----------------------------------------------------------------------------
// Admin OTP Challenge — Enums
// -----------------------------------------------------------------------------
//
// Frontend representations of the backend OTP Challenge enums.
//
// Source:
// - Prisma OtpPurpose
// - Prisma OtpStatus
//
// These values must remain aligned with the backend domain contract.
//
// -----------------------------------------------------------------------------

// =============================================================================
// OTP Challenge Purpose
// =============================================================================

export enum AdminOtpChallengePurpose {
  EMAIL_VERIFICATION = 'EMAIL_VERIFICATION',
  PHONE_VERIFICATION = 'PHONE_VERIFICATION',
  PASSWORD_RESET = 'PASSWORD_RESET',
  ACCOUNT_RECOVERY = 'ACCOUNT_RECOVERY',
}

// =============================================================================
// OTP Challenge Status
// =============================================================================

export enum AdminOtpChallengeStatus {
  PENDING = 'PENDING',
  VERIFIED = 'VERIFIED',
  EXPIRED = 'EXPIRED',
  CANCELLED = 'CANCELLED',
  FAILED = 'FAILED',
}

// =============================================================================
// Filter Options
// =============================================================================

export enum AdminOtpChallengeSortField {
  CREATED_AT = 'createdAt',
  UPDATED_AT = 'updatedAt',
  EXPIRES_AT = 'expiresAt',
  ATTEMPTS = 'attempts',
}

// =============================================================================
// Sort Direction
// =============================================================================

export enum AdminOtpChallengeSortDirection {
  ASC = 'asc',
  DESC = 'desc',
}