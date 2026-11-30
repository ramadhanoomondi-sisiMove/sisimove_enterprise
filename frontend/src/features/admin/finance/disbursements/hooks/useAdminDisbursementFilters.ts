
/**
 * -----------------------------------------------------------------------------
 * sisiMove Admin — Financial Disbursement Filters Hook
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 * - Own local disbursement directory filter state.
 * - Support updating individual filter values.
 * - Support replacing and resetting the filter state.
 *
 * Architecture:
 * - UI filter state belongs to this hook.
 * - Server-side filtering belongs to the backend collection endpoint.
 * - API query construction belongs to the directory integration layer.
 * - No HTTP requests or lifecycle calculations are performed here.
 * -----------------------------------------------------------------------------
 */

import { useCallback, useState } from 'react';

import type {
  AdminDisbursementFilters,
} from '../models';

// =============================================================================
// Filters
// =============================================================================

/**
 * Manage local financial disbursement directory filters.
 */
export function useAdminDisbursementFilters(
  initialFilters: AdminDisbursementFilters = {},
) {
  const [filters, setFilters] =
    useState<AdminDisbursementFilters>(initialFilters);

  /**
   * Update one or more filter values without replacing other filters.
   */
  const updateFilters = useCallback(
    (updates: Partial<AdminDisbursementFilters>) => {
      setFilters((current) => ({
        ...current,
        ...updates,
      }));
    },
    [],
  );

  /**
   * Replace the complete filter state.
   */
  const replaceFilters = useCallback(
    (nextFilters: AdminDisbursementFilters) => {
      setFilters(nextFilters);
    },
    [],
  );

  /**
   * Reset all filters.
   */
  const clearFilters = useCallback(() => {
    setFilters({});
  }, []);

  return {
    filters,

    setFilters,

    updateFilters,

    replaceFilters,

    clearFilters,
  };
}
