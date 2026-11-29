/**
 * -----------------------------------------------------------------------------
 * sisiMove Admin — Financial Settlements Query Hook
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 * - Fetch Financial Settlements through the feature API.
 * - Filter settlements by search, status and currency.
 * - Sort settlements using explicit sorting options.
 * - Paginate the filtered collection.
 * - Expose collection loading, error and refetch states.
 *
 * Architecture:
 * - API access remains in AdminSettlementsApi.
 * - Filtering, sorting and pagination are client-side.
 * - TanStack Query manages server data and caching.
 * - Query keys are shared with settlement detail and operation hooks.
 * -----------------------------------------------------------------------------
 */

import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';

import { adminSettlementsApi } from '../api';

import type {
  AdminSettlement,
  AdminSettlementFilters,
  AdminSettlementPage,
  AdminSettlementSortField,
  AdminSettlementSortOrder,
} from '../models';

// -----------------------------------------------------------------------------
// Pagination And Sorting Types
// -----------------------------------------------------------------------------

export interface AdminSettlementPagination {
  readonly page?: number;
  readonly pageSize?: number;
}

export interface AdminSettlementSort {
  readonly sortBy?: AdminSettlementSortField;
  readonly sortDirection?: AdminSettlementSortOrder;
}

// -----------------------------------------------------------------------------
// Query Keys
// -----------------------------------------------------------------------------

export const adminSettlementKeys = {
  all: ['admin', 'financial-settlements'] as const,

  lists: () =>
    [...adminSettlementKeys.all, 'list'] as const,

  list: () =>
    [...adminSettlementKeys.lists(), 'all'] as const,

  details: () =>
    [...adminSettlementKeys.all, 'detail'] as const,

  detail: (publicId: string) =>
    [
      ...adminSettlementKeys.details(),
      publicId.trim(),
    ] as const,

  items: (publicId: string) =>
    [
      ...adminSettlementKeys.all,
      'items',
      publicId.trim(),
    ] as const,
};

// -----------------------------------------------------------------------------
// Date Helpers
// -----------------------------------------------------------------------------

function toTimestamp(value: string | undefined): number {
  if (!value) {
    return 0;
  }

  const timestamp = new Date(value).getTime();

  return Number.isNaN(timestamp) ? 0 : timestamp;
}

// -----------------------------------------------------------------------------
// Search Helpers
// -----------------------------------------------------------------------------

function normalizeSearch(value: string | undefined): string {
  return value?.trim().toLowerCase() ?? '';
}

// -----------------------------------------------------------------------------
// Filtering And Sorting
// -----------------------------------------------------------------------------

/**
 * Filters and sorts a collection of Financial Settlements.
 *
 * This function contains no React or API dependencies and can be reused
 * by other admin settlement views.
 */
export function filterAdminSettlements(
  settlements: readonly AdminSettlement[],
  filters: AdminSettlementFilters = {},
  sort: AdminSettlementSort = {},
): AdminSettlement[] {
  const search = normalizeSearch(filters.search);

  const currency = filters.currency?.trim().toUpperCase();

  const filtered = settlements.filter((settlement) => {
    // -------------------------------------------------------------------------
    // Search
    // -------------------------------------------------------------------------

    if (search) {
      const searchableValues = [
        settlement.publicId,
        settlement.currency,
        settlement.status,
        ...settlement.items.flatMap((item) => [
          item.publicId,
          item.referenceType,
          item.referencePublicId,
          ...item.allocations.map((allocation) => allocation.publicId),
          ...item.allocations
            .map((allocation) => allocation.transactionPublicId)
            .filter((value): value is string => value !== undefined),
        ]),
      ];

      const matchesSearch = searchableValues.some((value) =>
        value.toLowerCase().includes(search),
      );

      if (!matchesSearch) {
        return false;
      }
    }

    // -------------------------------------------------------------------------
    // Settlement Status
    // -------------------------------------------------------------------------

    if (
      filters.status !== undefined &&
      settlement.status !== filters.status
    ) {
      return false;
    }

    // -------------------------------------------------------------------------
    // Currency
    // -------------------------------------------------------------------------

    if (
      currency !== undefined &&
      settlement.currency.toUpperCase() !== currency
    ) {
      return false;
    }

    return true;
  });

  // ---------------------------------------------------------------------------
  // Sorting
  // ---------------------------------------------------------------------------

  const sortBy = sort.sortBy ?? 'createdAt';
  const direction = sort.sortDirection === 'asc' ? 1 : -1;

  return [...filtered].sort((a, b) => {
    switch (sortBy) {
      case 'createdAt':
      case 'updatedAt':
        return (
          (toTimestamp(a[sortBy]) - toTimestamp(b[sortBy])) *
          direction
        );

      case 'totalAmount':
        return (a.totalAmount - b.totalAmount) * direction;

      case 'status':
        return a.status.localeCompare(b.status) * direction;

      default:
        return 0;
    }
  });
}

// -----------------------------------------------------------------------------
// Query Hook
// -----------------------------------------------------------------------------

export function useAdminSettlements(
  filters: AdminSettlementFilters = {},
  pagination: AdminSettlementPagination = {},
  sort: AdminSettlementSort = {},
) {
  // ---------------------------------------------------------------------------
  // Collection Query
  // ---------------------------------------------------------------------------

  const query = useQuery({
    queryKey: adminSettlementKeys.list(),
    queryFn: () => adminSettlementsApi.getAll(),
  });

  // ---------------------------------------------------------------------------
  // Server Data
  // ---------------------------------------------------------------------------

  const allSettlements = useMemo<AdminSettlement[]>(
    () => query.data ?? [],
    [query.data],
  );

  // ---------------------------------------------------------------------------
  // Filtering And Sorting
  // ---------------------------------------------------------------------------

  const filteredSettlements = useMemo(
    () =>
      filterAdminSettlements(
        allSettlements,
        filters,
        sort,
      ),
    [allSettlements, filters, sort],
  );

  // ---------------------------------------------------------------------------
  // Pagination
  // ---------------------------------------------------------------------------

  const pageSize = Math.max(
    1,
    Math.floor(pagination.pageSize ?? 20),
  );

  const totalItems = filteredSettlements.length;

  const totalPages = Math.max(
    1,
    Math.ceil(totalItems / pageSize),
  );

  const currentPage = Math.min(
    Math.max(1, Math.floor(pagination.page ?? 1)),
    totalPages,
  );

  const start = (currentPage - 1) * pageSize;

  const pageItems = filteredSettlements.slice(
    start,
    start + pageSize,
  );

  // ---------------------------------------------------------------------------
  // Page
  // ---------------------------------------------------------------------------

  const page: AdminSettlementPage = {
    items: pageItems,
    page: currentPage,
    limit: pageSize,
    totalItems,
    totalPages,
    hasNextPage: currentPage < totalPages,
    hasPreviousPage: currentPage > 1,
  };

  // ---------------------------------------------------------------------------
  // Return
  // ---------------------------------------------------------------------------

  return {
    settlements: pageItems,

    allSettlements,
    filteredSettlements,

    page,

    totalItems,
    totalPages,
    currentPage,
    pageSize,

    query,
    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    error: query.error,
    refetch: query.refetch,
  };
}