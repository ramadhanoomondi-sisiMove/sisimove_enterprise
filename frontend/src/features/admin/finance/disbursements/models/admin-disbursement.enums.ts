
/**
 * -----------------------------------------------------------------------------
 * sisiMove Admin — Disbursement Enums
 * -----------------------------------------------------------------------------
 *
 * Frontend representations of the disbursement lifecycle and destination
 * values defined by the backend.
 *
 * Keep these values aligned with the backend Prisma enums.
 * Do not introduce frontend-only lifecycle states.
 * -----------------------------------------------------------------------------
 */

export const ADMIN_DISBURSEMENT_STATUS = {
  PENDING: 'PENDING',
  PROCESSING: 'PROCESSING',
  COMPLETED: 'COMPLETED',
  FAILED: 'FAILED',
  CANCELLED: 'CANCELLED',
} as const;

export type AdminDisbursementStatus =
  (typeof ADMIN_DISBURSEMENT_STATUS)[keyof typeof ADMIN_DISBURSEMENT_STATUS];

export const ADMIN_DISBURSEMENT_ATTEMPT_STATUS = {
  PENDING: 'PENDING',
  PROCESSING: 'PROCESSING',
  SUCCEEDED: 'SUCCEEDED',
  FAILED: 'FAILED',
  CANCELLED: 'CANCELLED',
} as const;

export type AdminDisbursementAttemptStatus =
  (typeof ADMIN_DISBURSEMENT_ATTEMPT_STATUS)[keyof typeof ADMIN_DISBURSEMENT_ATTEMPT_STATUS];

export const ADMIN_DISBURSEMENT_DESTINATION_TYPE = {
  MOBILE_MONEY: 'MOBILE_MONEY',
  BANK_ACCOUNT: 'BANK_ACCOUNT',
  OTHER: 'OTHER',
} as const;

export type AdminDisbursementDestinationType =
  (typeof ADMIN_DISBURSEMENT_DESTINATION_TYPE)[keyof typeof ADMIN_DISBURSEMENT_DESTINATION_TYPE];
