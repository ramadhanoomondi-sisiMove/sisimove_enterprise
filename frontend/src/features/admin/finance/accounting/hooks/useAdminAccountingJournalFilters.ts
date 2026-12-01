// -----------------------------------------------------------------------------
// sisiMove Admin — Accounting Journal Filters Hook
// -----------------------------------------------------------------------------

import { useCallback, useState } from 'react';

import type {
  AdminAccountingJournalFilters,
} from '../models/admin-accounting-journal-filters.model';

const initialFilters: AdminAccountingJournalFilters = {};

export function useAdminAccountingJournalFilters(
  initialValue: AdminAccountingJournalFilters = initialFilters,
) {
  const [filters, setFilters] =
    useState<AdminAccountingJournalFilters>(initialValue);

  const updateFilters = useCallback(
    (updates: Partial<AdminAccountingJournalFilters>) => {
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