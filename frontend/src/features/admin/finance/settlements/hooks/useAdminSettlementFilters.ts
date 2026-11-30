/**
 * -----------------------------------------------------------------------------
 * sisiMove Admin — Financial Settlement Filters Hook
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 * - Own Financial Settlement filter state.
 * - Update individual filter values.
 * - Reset all filters.
 *
 * Architecture:
 * - No API dependencies.
 * - No TanStack Query dependencies.
 * - Filtering execution remains in useAdminSettlements.
 * -----------------------------------------------------------------------------
 */
'use client';

import { useCallback, useState } from 'react';

import type { AdminSettlementFilters } from '../models';

// -----------------------------------------------------------------------------
// Hook
// -----------------------------------------------------------------------------

export function useAdminSettlementFilters(
  initialFilters: AdminSettlementFilters = {},
) {
  const [filters, setFilters] = useState<AdminSettlementFilters>(
    initialFilters,
  );

  // ---------------------------------------------------------------------------
  // Update Filters
  // ---------------------------------------------------------------------------

  const updateFilters = useCallback(
    (updates: Partial<AdminSettlementFilters>) => {
      setFilters((current) => ({
        ...current,
        ...updates,
      }));
    },
    [],
  );

  // ---------------------------------------------------------------------------
  // Individual Filter Updates
  // ---------------------------------------------------------------------------

  const setSearch = useCallback((search: string | undefined) => {
    setFilters((current) => ({
      ...current,
      search,
    }));
  }, []);

  const setStatus = useCallback(
    (status: AdminSettlementFilters['status']) => {
      setFilters((current) => ({
        ...current,
        status,
      }));
    },
    [],
  );

  const setCurrency = useCallback((currency: string | undefined) => {
    setFilters((current) => ({
      ...current,
      currency,
    }));
  }, []);

  // ---------------------------------------------------------------------------
  // Reset
  // ---------------------------------------------------------------------------

  const resetFilters = useCallback(() => {
    setFilters({});
  }, []);

  // ---------------------------------------------------------------------------
  // Return
  // ---------------------------------------------------------------------------

  return {
    filters,

    setFilters,
    updateFilters,

    setSearch,
    setStatus,
    setCurrency,

    resetFilters,

    hasActiveFilters: Object.values(filters).some(
      (value) =>
        value !== undefined &&
        value !== null &&
        value !== '',
    ),
  };
}