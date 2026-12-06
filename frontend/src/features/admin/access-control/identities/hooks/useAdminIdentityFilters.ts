
// -----------------------------------------------------------------------------
// sisiMove Admin — Identity Filters Hook
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Manage Identity directory filter state.
// - Update individual filter values.
// - Clear all active filters.
// - Expose whether filters are active.
//
// Architecture:
// - Local React state only.
// - No API requests.
// - No TanStack Query cache management.
// - Filter definitions reuse AdminIdentityFilters.
//
// -----------------------------------------------------------------------------

import { useState } from 'react';

import type {
  AdminIdentityFilters,
} from '../models/admin-identity-filters.model';

import {
  AdminIdentitySortBy,
  AdminIdentitySortDirection,
} from '../models/admin-identity.enums';

// =============================================================================
// Hook
// =============================================================================

export function useAdminIdentityFilters(
  initialFilters: AdminIdentityFilters = {},
) {
  const [filters, setFilters] =
    useState<AdminIdentityFilters>(initialFilters);

  // ===========================================================================
  // Individual Filters
  // ===========================================================================

  const setSearch = (search: string): void => {
    setFilters((current) => ({
      ...current,
      search: search || undefined,
    }));
  };

  const setStatus = (
    status: AdminIdentityFilters['status'],
  ): void => {
    setFilters((current) => ({
      ...current,
      status,
    }));
  };

  const setRolePublicId = (
    rolePublicId: string,
  ): void => {
    setFilters((current) => ({
      ...current,
      rolePublicId: rolePublicId || undefined,
    }));
  };

  const setCreatedFrom = (
    createdFrom: string,
  ): void => {
    setFilters((current) => ({
      ...current,
      createdFrom: createdFrom || undefined,
    }));
  };

  const setCreatedTo = (
    createdTo: string,
  ): void => {
    setFilters((current) => ({
      ...current,
      createdTo: createdTo || undefined,
    }));
  };

  const setSortBy = (
    sortBy: AdminIdentitySortBy,
  ): void => {
    setFilters((current) => ({
      ...current,
      sortBy,
    }));
  };

  const setSortDirection = (
    sortDirection: AdminIdentitySortDirection,
  ): void => {
    setFilters((current) => ({
      ...current,
      sortDirection,
    }));
  };

  // ===========================================================================
  // Reset
  // ===========================================================================

  const clearFilters = (): void => {
    setFilters({});
  };

  // ===========================================================================
  // Derived State
  // ===========================================================================

  const hasActiveFilters = Object.values(filters).some(
    (value) =>
      value !== undefined &&
      value !== null &&
      value !== '',
  );

  return {
    filters,

    setFilters,

    setSearch,
    setStatus,
    setRolePublicId,
    setCreatedFrom,
    setCreatedTo,
    setSortBy,
    setSortDirection,

    clearFilters,

    hasActiveFilters,
  };
}
