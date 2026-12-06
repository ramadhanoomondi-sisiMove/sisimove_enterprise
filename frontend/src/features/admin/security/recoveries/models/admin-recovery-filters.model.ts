
// =============================================================================
// Admin Recovery — Filters Model
// =============================================================================
//
// Defines frontend directory filtering criteria.
//
// These filters are applied locally because the current backend
// GetRecoveriesQuery does not accept filtering parameters.
//
// =============================================================================

import {
  AdminRecoveryExpiryFilter,
  AdminRecoveryTokenFilter,
} from './admin-recovery.enums';

import type {
  AdminRecoveryStatus,
  AdminRecoveryType,
} from './admin-recovery.enums';

// =============================================================================
// Recovery Filters
// =============================================================================

export interface AdminRecoveryFilters {
  // ---------------------------------------------------------------------------
  // Search
  // ---------------------------------------------------------------------------

  search: string;

  // ---------------------------------------------------------------------------
  // Classification
  // ---------------------------------------------------------------------------

  status: AdminRecoveryStatus | 'ALL';

  type: AdminRecoveryType | 'ALL';

  // ---------------------------------------------------------------------------
  // Expiry
  // ---------------------------------------------------------------------------

  expiry: AdminRecoveryExpiryFilter;

  // ---------------------------------------------------------------------------
  // Token Presence
  // ---------------------------------------------------------------------------

  token: AdminRecoveryTokenFilter;

  // ---------------------------------------------------------------------------
  // Dynamic Usability
  // ---------------------------------------------------------------------------

  isUsable: boolean | null;

  // ---------------------------------------------------------------------------
  // Requested Date Range
  // ---------------------------------------------------------------------------

  requestedFrom: string | null;

  requestedTo: string | null;

  // ---------------------------------------------------------------------------
  // Expiry Date Range
  // ---------------------------------------------------------------------------

  expiresFrom: string | null;

  expiresTo: string | null;
}

// =============================================================================
// Default Filters
// =============================================================================

export const DEFAULT_ADMIN_RECOVERY_FILTERS: AdminRecoveryFilters = {
  search: '',

  status: 'ALL',

  type: 'ALL',

  expiry: AdminRecoveryExpiryFilter.ALL,

  token: AdminRecoveryTokenFilter.ALL,

  isUsable: null,

  requestedFrom: null,

  requestedTo: null,

  expiresFrom: null,

  expiresTo: null,
};

// =============================================================================
// Active Filter State
// =============================================================================

export interface AdminRecoveryActiveFilter {
  key: keyof AdminRecoveryFilters;

  label: string;

  value: string;
}
