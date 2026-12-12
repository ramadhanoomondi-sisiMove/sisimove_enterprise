
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Formatters
 * -----------------------------------------------------------------------------
 *
 * Shared formatting helpers for the Admin Support feature.
 *
 * Responsibilities:
 *
 * - Format support case dates consistently with the rest of the application.
 * - Format support case times and date-time values.
 * - Handle missing or invalid date values safely.
 * - Provide relative time labels for support activity and timelines.
 *
 * Date and time formatting is delegated to the shared foundation formatter.
 * This module must not introduce a second application-wide date format.
 *
 * -------------------------------------------------------------------------- */

import {
  formatDate,
  formatDateTime,
  formatTime,
} from '@/foundation';

// =============================================================================
// Types
// =============================================================================

/**
 * Date values returned by the Support API or stored in frontend models.
 */
export type AdminSupportDateValue = string | Date | null | undefined;

/**
 * Optional fallback displayed when a date value is unavailable or invalid.
 */
export interface AdminSupportDateFormatOptions {
  fallback?: string;
}

// =============================================================================
// Internal Date Validation
// =============================================================================

/**
 * Determine whether a date value represents a valid date.
 */
function isValidAdminSupportDate(
  value: AdminSupportDateValue,
): value is string | Date {
  if (value === null || value === undefined) {
    return false;
  }

  const date = value instanceof Date
    ? value
    : new Date(value);

  return !Number.isNaN(date.getTime());
}

// =============================================================================
// Format Support Date
// =============================================================================

/**
 * Format a Support date without displaying a time.
 *
 * Example:
 *
 *     2026-12-11 → 11 Dec 2026
 *
 * The actual presentation follows the shared foundation formatter.
 */
export function formatAdminSupportDate(
  value: AdminSupportDateValue,
  options: AdminSupportDateFormatOptions = {},
): string {
  const { fallback = '—' } = options;

  if (!isValidAdminSupportDate(value)) {
    return fallback;
  }

  return formatDate(value);
}

// =============================================================================
// Format Support Time
// =============================================================================

/**
 * Format a Support time without displaying the date.
 *
 * Example:
 *
 *     2026-12-11T10:30:00 → 10:30 am
 *
 * The actual presentation follows the shared foundation formatter.
 */
export function formatAdminSupportTime(
  value: AdminSupportDateValue,
  options: AdminSupportDateFormatOptions = {},
): string {
  const { fallback = '—' } = options;

  if (!isValidAdminSupportDate(value)) {
    return fallback;
  }

  return formatTime(value);
}

// =============================================================================
// Format Support Date and Time
// =============================================================================

/**
 * Format a Support date and time together.
 *
 * Useful for:
 *
 * - Case creation timestamps.
 * - Message timestamps.
 * - Assignment and resolution activity.
 * - Participant activity.
 */
export function formatAdminSupportDateTime(
  value: AdminSupportDateValue,
  options: AdminSupportDateFormatOptions = {},
): string {
  const { fallback = '—' } = options;

  if (!isValidAdminSupportDate(value)) {
    return fallback;
  }

  return formatDateTime(value);
}

// =============================================================================
// Format Relative Support Time
// =============================================================================

/**
 * Format a timestamp relative to the current time.
 *
 * Examples:
 *
 *     just now
 *     5 minutes ago
 *     2 hours ago
 *     yesterday
 *
 * This formatter is intended for activity timelines and message lists.
 *
 * Absolute date and time formatting remains delegated to the foundation
 * formatter functions above.
 */
export function formatAdminSupportRelativeTime(
  value: AdminSupportDateValue,
  options: AdminSupportDateFormatOptions = {},
): string {
  const { fallback = '—' } = options;

  if (!isValidAdminSupportDate(value)) {
    return fallback;
  }

  const date = value instanceof Date
    ? value
    : new Date(value);

  const differenceInSeconds = Math.round(
    (date.getTime() - Date.now()) / 1000,
  );

  const absoluteDifference = Math.abs(differenceInSeconds);

  const relativeFormatter = new Intl.RelativeTimeFormat(
    'en-KE',
    {
      numeric: 'auto',
    },
  );

  if (absoluteDifference < 60) {
    return relativeFormatter.format(
      differenceInSeconds,
      'second',
    );
  }

  const differenceInMinutes = Math.round(
    differenceInSeconds / 60,
  );

  if (Math.abs(differenceInMinutes) < 60) {
    return relativeFormatter.format(
      differenceInMinutes,
      'minute',
    );
  }

  const differenceInHours = Math.round(
    differenceInSeconds / 3600,
  );

  if (Math.abs(differenceInHours) < 24) {
    return relativeFormatter.format(
      differenceInHours,
      'hour',
    );
  }

  const differenceInDays = Math.round(
    differenceInSeconds / 86400,
  );

  if (Math.abs(differenceInDays) < 30) {
    return relativeFormatter.format(
      differenceInDays,
      'day',
    );
  }

  const differenceInMonths = Math.round(
    differenceInDays / 30,
  );

  if (Math.abs(differenceInMonths) < 12) {
    return relativeFormatter.format(
      differenceInMonths,
      'month',
    );
  }

  const differenceInYears = Math.round(
    differenceInDays / 365,
  );

  return relativeFormatter.format(
    differenceInYears,
    'year',
  );
}
