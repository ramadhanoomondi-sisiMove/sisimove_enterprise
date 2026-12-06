
 // =============================================================================
 // Admin Recovery — Query Model
 // =============================================================================
 //
 // Represents frontend directory query state.
 //
 // IMPORTANT:
 // This is NOT a backend GetRecoveriesQuery DTO.
 //
 // The current GET /recoveries endpoint accepts no query parameters.
 //
 // Search, filters and sorting are applied locally after retrieval.
 //
 // =============================================================================

import {
  AdminRecoveryExpiryFilter,
  AdminRecoverySortDirection,
  AdminRecoverySortField,
  AdminRecoveryTokenFilter,
} from './admin-recovery.enums';

import type {
  AdminRecoveryFilters,
} from './admin-recovery-filters.model';

// =============================================================================
// Recovery Directory Query
// =============================================================================

export interface AdminRecoveryQuery {
  // ---------------------------------------------------------------------------
  // Search
  // ---------------------------------------------------------------------------

  search: string;

  // ---------------------------------------------------------------------------
  // Filters
  // ---------------------------------------------------------------------------

  filters: AdminRecoveryFilters;

  // ---------------------------------------------------------------------------
  // Sorting
  // ---------------------------------------------------------------------------

  sortBy: AdminRecoverySortField;

  sortDirection: AdminRecoverySortDirection;

  // ---------------------------------------------------------------------------
  // Pagination
  // ---------------------------------------------------------------------------

  page: number;

  pageSize: number;
}

// =============================================================================
// Default Query
// =============================================================================

export const DEFAULT_ADMIN_RECOVERY_QUERY: AdminRecoveryQuery = {
  search: '',

  filters: {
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
  },

  sortBy: AdminRecoverySortField.REQUESTED_AT,

  sortDirection: AdminRecoverySortDirection.DESC,

  page: 1,

  pageSize: 10,
};
