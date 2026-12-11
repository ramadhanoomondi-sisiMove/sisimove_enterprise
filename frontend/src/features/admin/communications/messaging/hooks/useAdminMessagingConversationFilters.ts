'use client';

import { useCallback, useState } from 'react';

import type {
  AdminMessagingConversationFilters,
} from '../models/admin-messaging-conversation-filters.model';

// =============================================================================
// Hook
// =============================================================================

export function useAdminMessagingConversationFilters(
  initialFilters?: AdminMessagingConversationFilters,
) {
  const [filters, setFilters] =
    useState<AdminMessagingConversationFilters>(
      initialFilters ?? {},
    );

  // ===========================================================================
  // Update Filters
  // ===========================================================================

  const updateFilters = useCallback(
    (
      updates: Partial<AdminMessagingConversationFilters>,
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

  const setStatus = useCallback(
    (
      status: AdminMessagingConversationFilters['status'],
    ) => {
      updateFilters({ status });
    },
    [updateFilters],
  );

  const setType = useCallback(
    (
      type: AdminMessagingConversationFilters['type'],
    ) => {
      updateFilters({ type });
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

    setStatus,
    setType,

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
