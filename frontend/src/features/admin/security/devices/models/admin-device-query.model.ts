// -----------------------------------------------------------------------------
// Admin — Device Query Model
// -----------------------------------------------------------------------------
//
// Defines Device directory query and pagination contracts.
//
// IMPORTANT:
// The current backend GET /devices endpoint returns DeviceResponse[].
// It does not currently establish server-side pagination or filtering.
//
// These contracts prepare the frontend for a future administrative directory
// query without pretending those capabilities already exist.
// -----------------------------------------------------------------------------

import type {
  AdminDeviceSortDirection,
  AdminDeviceSortField,
} from './admin-device.enums';

import type { AdminDeviceFilters } from './admin-device-filters.model';

// =============================================================================
// Pagination
// =============================================================================

export interface AdminDevicePagination {
  readonly page: number;

  readonly pageSize: number;

  readonly totalItems: number;

  readonly totalPages: number;

  readonly hasPreviousPage: boolean;

  readonly hasNextPage: boolean;
}

// =============================================================================
// Pagination Request
// =============================================================================

export interface AdminDevicePaginationRequest {
  readonly page: number;

  readonly pageSize: number;
}

// =============================================================================
// Sorting
// =============================================================================

export interface AdminDeviceSort {
  readonly field: AdminDeviceSortField;

  readonly direction: AdminDeviceSortDirection;
}

// =============================================================================
// Device Directory Query
// =============================================================================

export interface AdminDeviceQuery {
  readonly filters: AdminDeviceFilters;

  readonly pagination: AdminDevicePaginationRequest;

  readonly sort: AdminDeviceSort;
}

// =============================================================================
// Query Parameters
// =============================================================================

/**
 * Transport-ready representation for a future paginated administrative
 * directory endpoint.
 *
 * Only serialize these parameters when the backend supports them.
 */
export interface AdminDeviceQueryParameters {
  readonly page?: number;

  readonly pageSize?: number;

  readonly search?: string;

  readonly status?: string;

  readonly trustLevel?: string;

  readonly deviceType?: string;

  readonly identityPublicId?: string;

  readonly sortBy?: string;

  readonly sortDirection?: string;

  readonly lastSeenFrom?: string;

  readonly lastSeenTo?: string;

  readonly createdFrom?: string;

  readonly createdTo?: string;
}

// =============================================================================
// Paginated Result
// =============================================================================

export interface AdminDevicePage {
  readonly items: readonly import('./admin-device.model').AdminDevice[];

  readonly pagination: AdminDevicePagination;
}

// =============================================================================
// Directory Result
// =============================================================================

export interface AdminDeviceDirectoryResult {
  readonly items: readonly import('./admin-device.model').AdminDevice[];

  readonly totalItems: number;

  readonly activeItems: number;

  readonly revokedItems: number;

  readonly trustedItems: number;
}