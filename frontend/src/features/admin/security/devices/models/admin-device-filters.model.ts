// -----------------------------------------------------------------------------
// Admin — Device Filters Model
// -----------------------------------------------------------------------------
//
// Defines the frontend filtering state for the Device directory.
//
// These filters are presentation/application state.
// They must not be assumed to be supported by the current backend endpoint.
// -----------------------------------------------------------------------------

import {
  AdminDeviceStatusFilter,
  AdminDeviceTrustFilter,
  AdminDeviceTypeFilter,
} from './admin-device.enums';

// =============================================================================
// Device Filters
// =============================================================================

export interface AdminDeviceFilters {
  // ---------------------------------------------------------------------------
  // Search
  // ---------------------------------------------------------------------------

  readonly search: string;

  // ---------------------------------------------------------------------------
  // Lifecycle
  // ---------------------------------------------------------------------------

  readonly status: AdminDeviceStatusFilter;

  // ---------------------------------------------------------------------------
  // Trust
  // ---------------------------------------------------------------------------

  readonly trustLevel: AdminDeviceTrustFilter;

  // ---------------------------------------------------------------------------
  // Classification
  // ---------------------------------------------------------------------------

  readonly deviceType: AdminDeviceTypeFilter;

  // ---------------------------------------------------------------------------
  // Identity
  // ---------------------------------------------------------------------------

  readonly identityPublicId?: string;

  // ---------------------------------------------------------------------------
  // Activity Date Range
  // ---------------------------------------------------------------------------

  readonly lastSeenFrom?: Date;

  readonly lastSeenTo?: Date;

  // ---------------------------------------------------------------------------
  // Creation Date Range
  // ---------------------------------------------------------------------------

  readonly createdFrom?: Date;

  readonly createdTo?: Date;
}

// =============================================================================
// Default Filters
// =============================================================================

export const ADMIN_DEVICE_DEFAULT_FILTERS: AdminDeviceFilters = {
  search: '',
  status: AdminDeviceStatusFilter.ALL,
  trustLevel: AdminDeviceTrustFilter.ALL,
  deviceType: AdminDeviceTypeFilter.ALL,
};

// =============================================================================
// Filter State
// =============================================================================

export interface AdminDeviceFilterState {
  readonly filters: AdminDeviceFilters;

  readonly activeFilterCount: number;

  readonly hasActiveFilters: boolean;
}

// =============================================================================
// Filter Updates
// =============================================================================

export type AdminDeviceFilterUpdate = Partial<AdminDeviceFilters>;