// -----------------------------------------------------------------------------
// sisiMove Admin — Accounting Account Filters Hook
// -----------------------------------------------------------------------------
// Owns local directory filter state only.
// It does not imply that these filters are backend query parameters.
// -----------------------------------------------------------------------------

import { useCallback, useState } from 'react';

import type {
  AdminAccountingAccountFilters,
} from '../models/admin-accounting-account-filters.model';

const initialFilters: AdminAccountingAccountFilters = {};

export function useAdminAccountingAccountFilters(
  initialValue: AdminAccountingAccountFilters = initialFilters,
) {
  const [filters, setFilters] =
    useState<AdminAccountingAccountFilters>(initialValue);

  const updateFilters = useCallback(
    (updates: Partial<AdminAccountingAccountFilters>) => {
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