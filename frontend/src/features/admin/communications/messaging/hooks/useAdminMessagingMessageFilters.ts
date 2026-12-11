
'use client';

import { useCallback, useState } from 'react';
import type {
  AdminMessagingMessageFilters,
} from '../models/admin-messaging-message-filters.model';

// =============================================================================
// Hook
// =============================================================================

export function useAdminMessagingMessageFilters(
  initialFilters?: AdminMessagingMessageFilters,
) {
  const [filters, setFilters] =
    useState<AdminMessagingMessageFilters>(
      initialFilters ?? {},
    );

  // ===========================================================================
  // Update Filters
  // ===========================================================================

  const updateFilters = useCallback(
    (
      updates: Partial<AdminMessagingMessageFilters>,
    ) => {
      setFilters((current) => ({
        ...current,
        ...updates,
      }));
    },
    [],
  );

  // ===========================================================================
  // Individual Filter Updates
  // ===========================================================================

  const setType = useCallback(
    (
      type: AdminMessagingMessageFilters['type'],
    ) => {
      updateFilters({ type });
    },
    [updateFilters],
  );

  const setStatus = useCallback(
    (
      status: AdminMessagingMessageFilters['status'],
    ) => {
      updateFilters({ status });
    },
    [updateFilters],
  );

  // ===========================================================================
  // Reset Filters
  // ===========================================================================

  const resetFilters = useCallback(() => {
    setFilters({});
  }, []);

  // ===========================================================================
  // Return
  // ===========================================================================

  return {
    filters,

    setFilters,
    updateFilters,

    setType,
    setStatus,

    resetFilters,

    hasActiveFilters:
      Object.values(filters).some(
        (value) =>
          value !== undefined &&
          value !== null &&
          value !== '',
      ),
  };
}
