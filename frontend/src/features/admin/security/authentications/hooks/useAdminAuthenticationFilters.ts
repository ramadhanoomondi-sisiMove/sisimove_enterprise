
// -----------------------------------------------------------------------------
// sisiMove Admin — Authentication Filters Hook
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Maintain Authentication filter state.
// - Filter supplied Authentication records locally.
// - Support search, status, password-change and failure-count filters.
// - Support a creation-date range.
//
// Architecture:
// - No API requests.
// - No server-side filtering.
// - Filter definitions remain in the Authentication models layer.
// - No Authentication business rules are implemented here.
//
// -----------------------------------------------------------------------------

import { useState } from 'react';

import type {
  AdminAuthentication,
} from '../models/admin-authentication.model';

import type {
  AdminAuthenticationFilters,
} from '../models/admin-authentication-filters.model';

// =============================================================================
// Search Helpers
// =============================================================================

function normalizeSearch(value: string | undefined): string {
  return value?.trim().toLowerCase() ?? '';
}

function toTimestamp(value: string | undefined): number | undefined {
  if (!value) {
    return undefined;
  }

  const timestamp = new Date(value).getTime();

  return Number.isNaN(timestamp) ? undefined : timestamp;
}

// =============================================================================
// Filtering
// =============================================================================

/**
 * Apply frontend filters to the supplied Authentication records.
 *
 * This function does not perform API requests or mutate the input array.
 */
export function filterAdminAuthentications(
  authentications: readonly AdminAuthentication[],
  filters: AdminAuthenticationFilters,
): AdminAuthentication[] {
  const search = normalizeSearch(filters.search);

  const createdAtFrom = toTimestamp(filters.createdAtFrom);
  const createdAtTo = toTimestamp(filters.createdAtTo);

  return authentications.filter((authentication) => {
    // -------------------------------------------------------------------------
    // Search
    // -------------------------------------------------------------------------

    if (search) {
      const searchableValues = [
        authentication.publicId,
        authentication.identityPublicId,
        authentication.status,
      ];

      const matchesSearch = searchableValues.some((value) =>
        value.toLowerCase().includes(search),
      );

      if (!matchesSearch) {
        return false;
      }
    }

    // -------------------------------------------------------------------------
    // Status
    // -------------------------------------------------------------------------

    if (
      filters.statuses?.length &&
      !filters.statuses.includes(authentication.status)
    ) {
      return false;
    }

    // -------------------------------------------------------------------------
    // Password Change Requirement
    // -------------------------------------------------------------------------

    if (
      filters.passwordMustChange !== undefined &&
      authentication.passwordMustChange !==
        filters.passwordMustChange
    ) {
      return false;
    }

    // -------------------------------------------------------------------------
    // Failed Authentication Count
    // -------------------------------------------------------------------------

    if (
      filters.minimumFailedAuthenticationCount !== undefined &&
      authentication.failedAuthenticationCount <
        filters.minimumFailedAuthenticationCount
    ) {
      return false;
    }

    if (
      filters.maximumFailedAuthenticationCount !== undefined &&
      authentication.failedAuthenticationCount >
        filters.maximumFailedAuthenticationCount
    ) {
      return false;
    }

    // -------------------------------------------------------------------------
    // Creation Date Range
    // -------------------------------------------------------------------------

    const createdAt = toTimestamp(authentication.createdAt);

    if (
      createdAtFrom !== undefined &&
      (createdAt === undefined || createdAt < createdAtFrom)
    ) {
      return false;
    }

    if (
      createdAtTo !== undefined &&
      (createdAt === undefined || createdAt > createdAtTo)
    ) {
      return false;
    }

    return true;
  });
}

// =============================================================================
// Hook
// =============================================================================

export function useAdminAuthenticationFilters(
  initialFilters: AdminAuthenticationFilters = {},
) {
  const [filters, setFilters] =
    useState<AdminAuthenticationFilters>(initialFilters);

  /**
   * Merge partial changes into the current filter state.
   */
  const updateFilters = (
    updates: Partial<AdminAuthenticationFilters>,
  ): void => {
    setFilters((current) => ({
      ...current,
      ...updates,
    }));
  };

  /**
   * Replace the current filter state.
   */
  const replaceFilters = (
    nextFilters: AdminAuthenticationFilters,
  ): void => {
    setFilters(nextFilters);
  };

  /**
   * Clear all active filters.
   */
  const resetFilters = (): void => {
    setFilters({});
  };

  /**
   * Apply the current filters to supplied records.
   */
  const applyFilters = (
    authentications: readonly AdminAuthentication[],
  ): AdminAuthentication[] =>
    filterAdminAuthentications(authentications, filters);

  return {
    filters,

    setFilters: replaceFilters,
    updateFilters,
    resetFilters,

    applyFilters,
  };
}
