
// =============================================================================
// Admin Recovery — Page Model
// =============================================================================
//
// Represents a locally paginated Recovery directory.
//
// The backend currently returns RecoveryResponse[] rather than a
// server-paginated response.
//
// =============================================================================

import type { AdminRecovery } from './admin-recovery.model';

// =============================================================================
// Pagination Metadata
// =============================================================================

export interface AdminRecoveryPagination {
  /** Current page number (1-based). */
  page: number;

  /** Number of records per page. */
  pageSize: number;

  /** Total records after filtering. */
  totalItems: number;

  /** Total available pages. */
  totalPages: number;

  /** Whether a previous page exists. */
  hasPreviousPage: boolean;

  /** Whether a next page exists. */
  hasNextPage: boolean;
}

// =============================================================================
// Recovery Page
// =============================================================================

export interface AdminRecoveryPage {
  /** Recovery records for the current page. */
  items: AdminRecovery[];

  /** Pagination metadata. */
  pagination: AdminRecoveryPagination;

  /** Total records before filtering. */
  totalRecords: number;

  /** Total records after filtering. */
  filteredRecords: number;
}

// =============================================================================
// Pagination Input
// =============================================================================

export interface AdminRecoveryPaginationInput {
  page: number;

  pageSize: number;
}