
import type {
  AdminPlatformOwnershipChangeRequestPayload,
  AdminPlatformOwnershipRejectRequest,
  AdminPlatformOwnershipCancelRequest,
  AdminPlatformOwnershipCompleteTransferRequest,
  AdminPlatformOwnershipInitiateRecoveryRequest,
  AdminPlatformOwnershipCompleteRecoveryRequest,
} from '../types';

/**
 * Validation utilities for ownership request payloads.
 */

export interface AdminPlatformOwnershipValidationResult {
  isValid: boolean;
  errors: string[];
}

const MAX_REASON_LENGTH = 2_000;
const MAX_REJECTION_REASON_LENGTH = 2_000;

/**
 * Check whether a value is a non-empty string.
 */
function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

/**
 * Check whether a string is a valid date.
 */
function isValidDateString(value: string): boolean {
  if (!isNonEmptyString(value)) return false;

  const date = new Date(value);

  return !Number.isNaN(date.getTime());
}

/**
 * Validate a required reason.
 */
function validateReason(
  reason: string,
  fieldName = 'Reason',
): string[] {
  if (!isNonEmptyString(reason)) {
    return [`${fieldName} is required.`];
  }

  if (reason.trim().length > MAX_REASON_LENGTH) {
    return [`${fieldName} must not exceed ${MAX_REASON_LENGTH} characters.`];
  }

  return [];
}

/**
 * Validate an ownership change request payload.
 */
export function validateAdminPlatformOwnershipChangeRequest(
  payload: AdminPlatformOwnershipChangeRequestPayload,
): AdminPlatformOwnershipValidationResult {
  const errors: string[] = [];

  if (!isNonEmptyString(payload.proposedOwnerIdentityPublicId)) {
    errors.push('Proposed owner identity is required.');
  }

  errors.push(...validateReason(payload.reason));

  if (
    payload.expiresAt !== undefined &&
    !isValidDateString(payload.expiresAt)
  ) {
    errors.push('Expiry date must be a valid date.');
  }

  if (
    payload.metadata !== undefined &&
    (typeof payload.metadata !== 'object' ||
      payload.metadata === null ||
      Array.isArray(payload.metadata))
  ) {
    errors.push('Metadata must be an object.');
  }

  if (
    payload.causationId !== undefined &&
    !isNonEmptyString(payload.causationId)
  ) {
    errors.push('Causation ID must be a non-empty string when provided.');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

/**
 * Validate an ownership change rejection payload.
 */
export function validateAdminPlatformOwnershipRejectRequest(
  payload: AdminPlatformOwnershipRejectRequest,
): AdminPlatformOwnershipValidationResult {
  const errors: string[] = [];

  if (!isNonEmptyString(payload.rejectionReason)) {
    errors.push('Rejection reason is required.');
  } else if (
    payload.rejectionReason.trim().length > MAX_REJECTION_REASON_LENGTH
  ) {
    errors.push(
      `Rejection reason must not exceed ${MAX_REJECTION_REASON_LENGTH} characters.`,
    );
  }

  if (
    payload.causationId !== undefined &&
    !isNonEmptyString(payload.causationId)
  ) {
    errors.push('Causation ID must be a non-empty string when provided.');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

/**
 * Validate an ownership change cancellation payload.
 */
export function validateAdminPlatformOwnershipCancelRequest(
  payload: AdminPlatformOwnershipCancelRequest,
): AdminPlatformOwnershipValidationResult {
  const errors = validateReason(
    payload.cancellationReason,
    'Cancellation reason',
  );

  if (
    payload.causationId !== undefined &&
    !isNonEmptyString(payload.causationId)
  ) {
    errors.push('Causation ID must be a non-empty string when provided.');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

/**
 * Validate a protected ownership transfer completion payload.
 */
export function validateAdminPlatformOwnershipCompleteTransferRequest(
  payload: AdminPlatformOwnershipCompleteTransferRequest,
): AdminPlatformOwnershipValidationResult {
  const errors = validateReason(payload.reason);

  if (
    payload.causationId !== undefined &&
    !isNonEmptyString(payload.causationId)
  ) {
    errors.push('Causation ID must be a non-empty string when provided.');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

/**
 * Validate an ownership recovery initiation payload.
 */
export function validateAdminPlatformOwnershipInitiateRecoveryRequest(
  payload: AdminPlatformOwnershipInitiateRecoveryRequest,
): AdminPlatformOwnershipValidationResult {
  const errors = validateReason(payload.reason);

  if (
    payload.metadata !== undefined &&
    (typeof payload.metadata !== 'object' ||
      payload.metadata === null ||
      Array.isArray(payload.metadata))
  ) {
    errors.push('Metadata must be an object.');
  }

  if (
    payload.causationId !== undefined &&
    !isNonEmptyString(payload.causationId)
  ) {
    errors.push('Causation ID must be a non-empty string when provided.');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

/**
 * Validate an ownership recovery completion payload.
 */
export function validateAdminPlatformOwnershipCompleteRecoveryRequest(
  payload: AdminPlatformOwnershipCompleteRecoveryRequest,
): AdminPlatformOwnershipValidationResult {
  const errors: string[] = [];

  if (!isNonEmptyString(payload.recoveredOwnerIdentityPublicId)) {
    errors.push('Recovered owner identity is required.');
  }

  errors.push(...validateReason(payload.reason));

  if (
    payload.metadata !== undefined &&
    (typeof payload.metadata !== 'object' ||
      payload.metadata === null ||
      Array.isArray(payload.metadata))
  ) {
    errors.push('Metadata must be an object.');
  }

  if (
    payload.causationId !== undefined &&
    !isNonEmptyString(payload.causationId)
  ) {
    errors.push('Causation ID must be a non-empty string when provided.');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}
