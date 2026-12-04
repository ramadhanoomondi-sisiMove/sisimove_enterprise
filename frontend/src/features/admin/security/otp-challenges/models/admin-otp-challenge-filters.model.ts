// -----------------------------------------------------------------------------
// Admin OTP Challenge — Filters Model
// -----------------------------------------------------------------------------
//
// Represents client-side filtering, sorting and pagination state for the
// OTP Challenge directory.
//
// IMPORTANT:
// These filters are applied to records retrieved from:
//
// GET /otp-challenges/active
//
// They are not backend query parameters.
//
// -----------------------------------------------------------------------------

import {
  AdminOtpChallengePurpose,
  AdminOtpChallengeSortDirection,
  AdminOtpChallengeSortField,
  AdminOtpChallengeStatus,
} from './admin-otp-challenge.enums';

// =============================================================================
// Directory Filters
// =============================================================================

export interface AdminOtpChallengeFilters {
  // ---------------------------------------------------------------------------
  // Search
  // ---------------------------------------------------------------------------

  /**
   * Searches challenge public ID and identity public ID.
   */
  search: string;

  // ---------------------------------------------------------------------------
  // Status
  // ---------------------------------------------------------------------------

  /**
   * Filter by OTP Challenge lifecycle status.
   *
   * Null means all statuses.
   */
  status: AdminOtpChallengeStatus | null;

  // ---------------------------------------------------------------------------
  // Purpose
  // ---------------------------------------------------------------------------

  /**
   * Filter by OTP Challenge business purpose.
   *
   * Null means all purposes.
   */
  purpose: AdminOtpChallengePurpose | null;

  // ---------------------------------------------------------------------------
  // Creation Date
  // ---------------------------------------------------------------------------

  /**
   * Inclusive lower creation-date boundary.
   *
   * ISO 8601 date string.
   */
  createdFrom: string | null;

  /**
   * Inclusive upper creation-date boundary.
   *
   * ISO 8601 date string.
   */
  createdTo: string | null;

  // ---------------------------------------------------------------------------
  // Expiration
  // ---------------------------------------------------------------------------

  /**
   * Whether to show only challenges that have expired according to the
   * client-side current time.
   *
   * Null means no expiration filter.
   */
  expired: boolean | null;
}

// =============================================================================
// Directory Sorting
// =============================================================================

export interface AdminOtpChallengeSort {
  field: AdminOtpChallengeSortField;
  direction: AdminOtpChallengeSortDirection;
}

// =============================================================================
// Directory Pagination
// =============================================================================

export interface AdminOtpChallengePagination {
  /**
   * Current page number. Starts at 1.
   */
  page: number;

  /**
   * Number of records displayed per page.
   */
  pageSize: number;
}

// =============================================================================
// Complete Directory State
// =============================================================================

export interface AdminOtpChallengeDirectoryState {
  filters: AdminOtpChallengeFilters;
  sort: AdminOtpChallengeSort;
  pagination: AdminOtpChallengePagination;
}

// =============================================================================
// Default Values
// =============================================================================

export const DEFAULT_ADMIN_OTP_CHALLENGE_FILTERS: AdminOtpChallengeFilters = {
  search: '',
  status: null,
  purpose: null,
  createdFrom: null,
  createdTo: null,
  expired: null,
};

export const DEFAULT_ADMIN_OTP_CHALLENGE_SORT: AdminOtpChallengeSort = {
  field: AdminOtpChallengeSortField.CREATED_AT,
  direction: AdminOtpChallengeSortDirection.DESC,
};

export const DEFAULT_ADMIN_OTP_CHALLENGE_PAGINATION: AdminOtpChallengePagination =
  {
    page: 1,
    pageSize: 10,
  };

export const DEFAULT_ADMIN_OTP_CHALLENGE_DIRECTORY_STATE: AdminOtpChallengeDirectoryState =
  {
    filters: DEFAULT_ADMIN_OTP_CHALLENGE_FILTERS,
    sort: DEFAULT_ADMIN_OTP_CHALLENGE_SORT,
    pagination: DEFAULT_ADMIN_OTP_CHALLENGE_PAGINATION,
  };