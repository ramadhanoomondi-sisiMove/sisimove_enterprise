// -----------------------------------------------------------------------------
// sisiMove Admin — Accounting Period Filters Hook
// -----------------------------------------------------------------------------

import { useCallback, useState } from 'react';

import type {
  AdminAccountingPeriodFilters,
} from '../models/admin-accounting-period-filters.model';

const initialFilters: AdminAccountingPeriodFilters = {};

export function useAdminAccountingPeriodFilters(
  initialValue: AdminAccountingPeriodFilters = initialFilters,
) {
  const [filters, setFilters] =
    useState<AdminAccountingPeriodFilters>(initialValue);

  const updateFilters = useCallback(
    (updates: Partial<AdminAccountingPeriodFilters>) => {
      setFilters((current) => ({
        ...current,
        ...updates,
      }));
    },
    [],
  );

  const resetFilters = useCallback(() => {
    setFilters(initialFilters);
  }, []);

  return {
    filters,
    setFilters,
    updateFilters,
    resetFilters,
  };
}