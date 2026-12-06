
// =============================================================================
// sisiMove Admin — Recovery Filters Hook
// =============================================================================
//
// Responsibilities:
// - Maintain Recovery filter state.
// - Filter supplied Recovery records locally.
// - Support search, status, type, expiry and token filters.
// - Support backend-derived usability filtering.
// - Support requested and expiry date ranges.
// - Count active filters.
//
// Architecture:
// - No API requests.
// - No server-side filtering.
// - Filter definitions remain in the Recovery models layer.
// - Backend-derived lifecycle flags are preserved.
// - No Recovery records are mutated.
//
// =============================================================================

'use client';

import { useState } from 'react';

import type {
  AdminRecovery,
} from '../models/admin-recovery.model';

import type {
  AdminRecoveryFilters,
  AdminRecoveryActiveFilter,
} from '../models/admin-recovery-filters.model';

import {
  DEFAULT_ADMIN_RECOVERY_FILTERS,
} from '../models/admin-recovery-filters.model';

import {
  AdminRecoveryExpiryFilter,
  AdminRecoveryStatus,
  AdminRecoveryTokenFilter,
  AdminRecoveryType,
} from '../models/admin-recovery.enums';

// =============================================================================
// Constants
// =============================================================================

/**
 * Presentation threshold for the EXPIRING_SOON directory filter.
 *
 * This is a frontend display window, not a backend lifecycle rule.
 * The backend remains authoritative for isExpired and isUsable.
 */
const EXPIRING_SOON_WINDOW_MS =
  7 * 24 * 60 * 60 * 1000;

// =============================================================================
// Search Helpers
// =============================================================================

function normalizeSearch(
  value: string | undefined,
): string {
  return value?.trim().toLowerCase() ?? '';
}

// =============================================================================
// Date Helpers
// =============================================================================

function toStartOfDayTimestamp(
  value: string | null,
): number | undefined {
  if (!value) {
    return undefined;
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return undefined;
  }

  date.setHours(0, 0, 0, 0);

  return date.getTime();
}

function toEndOfDayTimestamp(
  value: string | null,
): number | undefined {
  if (!value) {
    return undefined;
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return undefined;
  }

  date.setHours(23, 59, 59, 999);

  return date.getTime();
}

function toTimestamp(
  value: string | undefined,
): number | undefined {
  if (!value) {
    return undefined;
  }

  const timestamp = new Date(value).getTime();

  return Number.isNaN(timestamp)
    ? undefined
    : timestamp;
}

// =============================================================================
// Recovery Filtering
// =============================================================================

/**
 * Apply frontend filters to supplied Recovery records.
 *
 * The input array is not mutated.
 *
 * Searchable fields:
 * - publicId
 * - identityPublicId
 * - type
 * - status
 *
 * Date filtering:
 * - requestedAt for requested date ranges.
 * - expiresAt for expiry date ranges.
 *
 * Expiry filtering:
 * - Uses backend isExpired for EXPIRED / NOT_EXPIRED.
 * - Uses a seven-day display window for EXPIRING_SOON.
 */
export function filterAdminRecoveries(
  recoveries: readonly AdminRecovery[],
  filters: AdminRecoveryFilters,
): AdminRecovery[] {
  const search = normalizeSearch(filters.search);

  const requestedFrom =
    toStartOfDayTimestamp(filters.requestedFrom);

  const requestedTo =
    toEndOfDayTimestamp(filters.requestedTo);

  const expiresFrom =
    toStartOfDayTimestamp(filters.expiresFrom);

  const expiresTo =
    toEndOfDayTimestamp(filters.expiresTo);

  const now = Date.now();

  const expiringSoonThreshold =
    now + EXPIRING_SOON_WINDOW_MS;

  return recoveries.filter((recovery) => {
    // -------------------------------------------------------------------------
    // Search
    // -------------------------------------------------------------------------

    if (search) {
      const searchableValues = [
        recovery.publicId,
        recovery.identityPublicId,
        recovery.type,
        recovery.status,
      ];

      const matchesSearch = searchableValues.some(
        (value) =>
          value?.toLowerCase().includes(search) ?? false,
      );

      if (!matchesSearch) {
        return false;
      }
    }

    // -------------------------------------------------------------------------
    // Lifecycle Status
    // -------------------------------------------------------------------------

    if (
      filters.status !== 'ALL' &&
      recovery.status !== filters.status
    ) {
      return false;
    }

    // -------------------------------------------------------------------------
    // Recovery Type
    // -------------------------------------------------------------------------

    if (
      filters.type !== 'ALL' &&
      recovery.type !== filters.type
    ) {
      return false;
    }

    // -------------------------------------------------------------------------
    // Expiry
    // -------------------------------------------------------------------------

    if (
      filters.expiry === AdminRecoveryExpiryFilter.EXPIRED &&
      !recovery.isExpired
    ) {
      return false;
    }

    if (
      filters.expiry === AdminRecoveryExpiryFilter.NOT_EXPIRED &&
      recovery.isExpired
    ) {
      return false;
    }

    if (
      filters.expiry === AdminRecoveryExpiryFilter.EXPIRING_SOON
    ) {
      const expiresAt = toTimestamp(recovery.expiresAt);

      if (
        recovery.isExpired ||
        expiresAt === undefined ||
        expiresAt <= now ||
        expiresAt > expiringSoonThreshold
      ) {
        return false;
      }
    }

    // -------------------------------------------------------------------------
    // Recovery Token Presence
    // -------------------------------------------------------------------------

    if (
      filters.token === AdminRecoveryTokenFilter.PRESENT &&
      !recovery.hasRecoveryToken
    ) {
      return false;
    }

    if (
      filters.token === AdminRecoveryTokenFilter.ABSENT &&
      recovery.hasRecoveryToken
    ) {
      return false;
    }

    // -------------------------------------------------------------------------
    // Backend-Derived Usability
    // -------------------------------------------------------------------------

    if (
      filters.isUsable !== null &&
      recovery.isUsable !== filters.isUsable
    ) {
      return false;
    }

    // -------------------------------------------------------------------------
    // Requested Date Range
    // -------------------------------------------------------------------------

    const requestedAt =
      toTimestamp(recovery.requestedAt);

    if (
      requestedFrom !== undefined &&
      (
        requestedAt === undefined ||
        requestedAt < requestedFrom
      )
    ) {
      return false;
    }

    if (
      requestedTo !== undefined &&
      (
        requestedAt === undefined ||
        requestedAt > requestedTo
      )
    ) {
      return false;
    }

    // -------------------------------------------------------------------------
    // Expiry Date Range
    // -------------------------------------------------------------------------

    const expiresAt =
      toTimestamp(recovery.expiresAt);

    if (
      expiresFrom !== undefined &&
      (
        expiresAt === undefined ||
        expiresAt < expiresFrom
      )
    ) {
      return false;
    }

    if (
      expiresTo !== undefined &&
      (
        expiresAt === undefined ||
        expiresAt > expiresTo
      )
    ) {
      return false;
    }

    return true;
  });
}

// =============================================================================
// Active Filter Count
// =============================================================================

function getActiveAdminRecoveryFilterCount(
  filters: AdminRecoveryFilters,
): number {
  let count = 0;

  if (normalizeSearch(filters.search)) {
    count += 1;
  }

  if (filters.status !== 'ALL') {
    count += 1;
  }

  if (filters.type !== 'ALL') {
    count += 1;
  }

  if (filters.expiry !== AdminRecoveryExpiryFilter.ALL) {
    count += 1;
  }

  if (filters.token !== AdminRecoveryTokenFilter.ALL) {
    count += 1;
  }

  if (filters.isUsable !== null) {
    count += 1;
  }

  if (filters.requestedFrom) {
    count += 1;
  }

  if (filters.requestedTo) {
    count += 1;
  }

  if (filters.expiresFrom) {
    count += 1;
  }

  if (filters.expiresTo) {
    count += 1;
  }

  return count;
}

// =============================================================================
// Active Filter Descriptions
// =============================================================================

function getActiveAdminRecoveryFilters(
  filters: AdminRecoveryFilters,
): AdminRecoveryActiveFilter[] {
  const activeFilters: AdminRecoveryActiveFilter[] = [];

  if (normalizeSearch(filters.search)) {
    activeFilters.push({
      key: 'search',
      label: 'Search',
      value: filters.search.trim(),
    });
  }

  if (filters.status !== 'ALL') {
    activeFilters.push({
      key: 'status',
      label: 'Status',
      value: filters.status,
    });
  }

  if (filters.type !== 'ALL') {
    activeFilters.push({
      key: 'type',
      label: 'Type',
      value: filters.type,
    });
  }

  if (filters.expiry !== AdminRecoveryExpiryFilter.ALL) {
    activeFilters.push({
      key: 'expiry',
      label: 'Expiry',
      value: filters.expiry,
    });
  }

  if (filters.token !== AdminRecoveryTokenFilter.ALL) {
    activeFilters.push({
      key: 'token',
      label: 'Recovery token',
      value: filters.token,
    });
  }

  if (filters.isUsable !== null) {
    activeFilters.push({
      key: 'isUsable',
      label: 'Usability',
      value: filters.isUsable ? 'Usable' : 'Not usable',
    });
  }

  if (filters.requestedFrom) {
    activeFilters.push({
      key: 'requestedFrom',
      label: 'Requested from',
      value: filters.requestedFrom,
    });
  }

  if (filters.requestedTo) {
    activeFilters.push({
      key: 'requestedTo',
      label: 'Requested to',
      value: filters.requestedTo,
    });
  }

  if (filters.expiresFrom) {
    activeFilters.push({
      key: 'expiresFrom',
      label: 'Expires from',
      value: filters.expiresFrom,
    });
  }

  if (filters.expiresTo) {
    activeFilters.push({
      key: 'expiresTo',
      label: 'Expires to',
      value: filters.expiresTo,
    });
  }

  return activeFilters;
}

// =============================================================================
// Hook
// =============================================================================

export function useAdminRecoveryFilters(
  initialFilters: AdminRecoveryFilters =
    DEFAULT_ADMIN_RECOVERY_FILTERS,
) {
  const [filters, setFilters] =
    useState<AdminRecoveryFilters>(initialFilters);

  /**
   * Merge partial changes into the current filter state.
   */
  const updateFilters = (
    updates: Partial<AdminRecoveryFilters>,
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
    nextFilters: AdminRecoveryFilters,
  ): void => {
    setFilters(nextFilters);
  };

  /**
   * Clear all active filters.
   */
  const resetFilters = (): void => {
    setFilters({
      ...DEFAULT_ADMIN_RECOVERY_FILTERS,
    });
  };

  /**
   * Apply the current filters to supplied records.
   */
  const applyFilters = (
    recoveries: readonly AdminRecovery[],
  ): AdminRecovery[] =>
    filterAdminRecoveries(recoveries, filters);

  const activeFilterCount =
    getActiveAdminRecoveryFilterCount(filters);

  const activeFilters =
    getActiveAdminRecoveryFilters(filters);

  return {
    filters,

    activeFilters,

    activeFilterCount,

    hasActiveFilters: activeFilterCount > 0,

    setFilters: replaceFilters,
    updateFilters,
    resetFilters,

    applyFilters,
  };
}
