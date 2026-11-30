
/**
 * -----------------------------------------------------------------------------
 * sisiMove Admin — Disbursement Directory Query Model
 * -----------------------------------------------------------------------------
 *
 * Defines the query parameters supported by the backend financial
 * disbursement collection endpoint.
 *
 * Responsibilities:
 * - describe supported collection filters;
 * - define server-side sorting;
 * - define zero-based offset pagination.
 *
 * Architecture:
 * - filtering, sorting and pagination are performed by the backend;
 * - transport serialization belongs to AdminDisbursementsApi;
 * - frontend-only directory filters are not part of this contract.
 * -----------------------------------------------------------------------------
 */

import type {
  AdminDisbursementStatus,
} from './admin-disbursement.enums';

// =============================================================================
// Sorting
// =============================================================================

export const ADMIN_DISBURSEMENT_SORT_FIELD = {
  REQUESTED_AT: 'requestedAt',
  CREATED_AT: 'createdAt',
  AMOUNT: 'amount',
  STATUS: 'status',
} as const;

export type AdminDisbursementSortField =
  (typeof ADMIN_DISBURSEMENT_SORT_FIELD)[keyof typeof ADMIN_DISBURSEMENT_SORT_FIELD];

export type AdminDisbursementSortDirection = 'asc' | 'desc';

// =============================================================================
// Collection Query
// =============================================================================

/**
 * Backend collection query parameters for financial disbursements.
 *
 * Optional filters:
 * - statuses
 * - sourceAccountPublicId
 * - referenceType and referencePublicId
 * - requestedFrom and requestedTo
 *
 * Pagination:
 * - skip: zero-based number of records to skip;
 * - take: maximum number of records to retrieve.
 *
 * Sorting is performed by the backend.
 */
export interface AdminDisbursementQuery {
  readonly statuses?: readonly AdminDisbursementStatus[];

  readonly sourceAccountPublicId?: string;

  readonly referenceType?: string;

  readonly referencePublicId?: string;

  readonly requestedFrom?: string;

  readonly requestedTo?: string;

  readonly skip: number;

  readonly take: number;

  readonly sortBy: AdminDisbursementSortField;

  readonly sortDirection: AdminDisbursementSortDirection;
}
