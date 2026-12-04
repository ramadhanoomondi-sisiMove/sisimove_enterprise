
'use client';

// -----------------------------------------------------------------------------
// sisiMove Admin — Device Filters Hook
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Maintain Device filter state.
// - Filter supplied Device records locally.
// - Support search, lifecycle, trust and device type filters.
// - Support identity filtering.
// - Support last-seen and creation date ranges.
//
// Architecture:
// - No API requests.
// - No server-side filtering.
// - Filter definitions remain in the Device models layer.
// - No Device lifecycle or business rules are implemented here.
//
// -----------------------------------------------------------------------------

import { useState } from 'react';

import type {
  AdminDevice,
} from '../models/admin-device.model';

import type {
  AdminDeviceFilters,
} from '../models/admin-device-filters.model';

import {
  ADMIN_DEVICE_DEFAULT_FILTERS,
} from '../models/admin-device-filters.model';

import {
  AdminDeviceStatusFilter,
  AdminDeviceTrustFilter,
  AdminDeviceTypeFilter,
} from '../models/admin-device.enums';

// =============================================================================
// Search Helpers
// =============================================================================

function normalizeSearch(
  value: string | undefined,
): string {
  return value?.trim().toLowerCase() ?? '';
}

function toTimestamp(
  value: Date | undefined,
): number | undefined {
  if (!value) {
    return undefined;
  }

  const timestamp = value.getTime();

  return Number.isNaN(timestamp)
    ? undefined
    : timestamp;
}

function toEndOfDayTimestamp(
  value: Date | undefined,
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

// =============================================================================
// Filtering
// =============================================================================

/**
 * Apply frontend filters to supplied Device records.
 *
 * The input array is not mutated.
 *
 * Date filtering uses:
 * - lastSeenAt for activity date ranges.
 * - createdAt for creation date ranges.
 */
export function filterAdminDevices(
  devices: readonly AdminDevice[],
  filters: AdminDeviceFilters,
): AdminDevice[] {
  const search = normalizeSearch(filters.search);

  const identityPublicId =
    normalizeSearch(filters.identityPublicId);

  const lastSeenFrom = toTimestamp(filters.lastSeenFrom);

  const lastSeenTo = toEndOfDayTimestamp(
    filters.lastSeenTo,
  );

  const createdFrom = toTimestamp(filters.createdFrom);

  const createdTo = toEndOfDayTimestamp(
    filters.createdTo,
  );

  return devices.filter((device) => {
    // -------------------------------------------------------------------------
    // Search
    // -------------------------------------------------------------------------

    if (search) {
      const searchableValues = [
        device.publicId,
        device.identityPublicId,
        device.name,
        device.platform,
        device.operatingSystem,
        device.operatingSystemVersion,
        device.browser,
        device.browserVersion,
        device.deviceType,
        device.status,
        device.trustLevel,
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
      filters.status !== AdminDeviceStatusFilter.ALL &&
      String(device.status) !== String(filters.status)
    ) {
      return false;
    }

    // -------------------------------------------------------------------------
    // Trust Level
    // -------------------------------------------------------------------------

    if (
      filters.trustLevel !== AdminDeviceTrustFilter.ALL &&
      String(device.trustLevel) !== String(filters.trustLevel)
    ) {
      return false;
    }

    // -------------------------------------------------------------------------
    // Device Type
    // -------------------------------------------------------------------------

    if (
      filters.deviceType !== AdminDeviceTypeFilter.ALL &&
      String(device.deviceType) !== String(filters.deviceType)
    ) {
      return false;
    }

    // -------------------------------------------------------------------------
    // Identity
    // -------------------------------------------------------------------------

    if (
      identityPublicId &&
      !device.identityPublicId
        .toLowerCase()
        .includes(identityPublicId)
    ) {
      return false;
    }

    // -------------------------------------------------------------------------
    // Last-Seen Date Range
    // -------------------------------------------------------------------------

    const lastSeenAt = toTimestamp(device.lastSeenAt);

    if (
      lastSeenFrom !== undefined &&
      (lastSeenAt === undefined || lastSeenAt < lastSeenFrom)
    ) {
      return false;
    }

    if (
      lastSeenTo !== undefined &&
      (lastSeenAt === undefined || lastSeenAt > lastSeenTo)
    ) {
      return false;
    }

    // -------------------------------------------------------------------------
    // Creation Date Range
    // -------------------------------------------------------------------------

    const createdAt = device.createdAt.getTime();

    if (
      createdFrom !== undefined &&
      (Number.isNaN(createdAt) || createdAt < createdFrom)
    ) {
      return false;
    }

    if (
      createdTo !== undefined &&
      (Number.isNaN(createdAt) || createdAt > createdTo)
    ) {
      return false;
    }

    return true;
  });
}

// =============================================================================
// Active Filter Count
// =============================================================================

function getActiveAdminDeviceFilterCount(
  filters: AdminDeviceFilters,
): number {
  let count = 0;

  if (normalizeSearch(filters.search)) {
    count += 1;
  }

  if (filters.status !== AdminDeviceStatusFilter.ALL) {
    count += 1;
  }

  if (filters.trustLevel !== AdminDeviceTrustFilter.ALL) {
    count += 1;
  }

  if (filters.deviceType !== AdminDeviceTypeFilter.ALL) {
    count += 1;
  }

  if (normalizeSearch(filters.identityPublicId)) {
    count += 1;
  }

  if (filters.lastSeenFrom) {
    count += 1;
  }

  if (filters.lastSeenTo) {
    count += 1;
  }

  if (filters.createdFrom) {
    count += 1;
  }

  if (filters.createdTo) {
    count += 1;
  }

  return count;
}

// =============================================================================
// Hook
// =============================================================================

export function useAdminDeviceFilters(
  initialFilters: AdminDeviceFilters =
    ADMIN_DEVICE_DEFAULT_FILTERS,
) {
  const [filters, setFilters] =
    useState<AdminDeviceFilters>(initialFilters);

  /**
   * Merge partial changes into the current filter state.
   */
  const updateFilters = (
    updates: Partial<AdminDeviceFilters>,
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
    nextFilters: AdminDeviceFilters,
  ): void => {
    setFilters(nextFilters);
  };

  /**
   * Clear all active filters.
   */
  const resetFilters = (): void => {
    setFilters(ADMIN_DEVICE_DEFAULT_FILTERS);
  };

  /**
   * Apply the current filters to supplied records.
   */
  const applyFilters = (
    devices: readonly AdminDevice[],
  ): AdminDevice[] =>
    filterAdminDevices(devices, filters);

  const activeFilterCount =
    getActiveAdminDeviceFilterCount(filters);

  return {
    filters,

    activeFilterCount,

    hasActiveFilters: activeFilterCount > 0,

    setFilters: replaceFilters,
    updateFilters,
    resetFilters,

    applyFilters,
  };
}
