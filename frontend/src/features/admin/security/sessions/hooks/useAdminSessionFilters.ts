
// -----------------------------------------------------------------------------
// sisiMove Admin — Session Filters Hook
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Maintain Session filter state.
// - Filter supplied Session records locally.
// - Support search, status, identity, device and location filters.
// - Support a Session creation-date range.
//
// Architecture:
// - No API requests.
// - No server-side filtering.
// - Filter definitions remain in the Session models layer.
// - No Session lifecycle or business rules are implemented here.
//
// -----------------------------------------------------------------------------

import { useState } from 'react';

import type {
  AdminSession,
} from '../models/admin-session.model';

import type {
  AdminSessionFilters,
} from '../models/admin-session-filters.model';

import {
  ADMIN_SESSION_FILTERS_INITIAL_STATE,
} from '../models/admin-session-filters.model';

// =============================================================================
// Search Helpers
// =============================================================================

function normalizeSearch(
  value: string | undefined,
): string {
  return value?.trim().toLowerCase() ?? '';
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

function toEndOfDayTimestamp(
  value: string | undefined,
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
 * Apply frontend filters to supplied Session records.
 *
 * The input array is not mutated.
 * Date filtering is based on the Session createdAt field.
 */
export function filterAdminSessions(
  sessions: readonly AdminSession[],
  filters: AdminSessionFilters,
): AdminSession[] {
  const search = normalizeSearch(filters.search);

  const identityPublicId =
    normalizeSearch(filters.identityPublicId);

  const devicePublicId =
    normalizeSearch(filters.devicePublicId);

  const countryCode =
    normalizeSearch(filters.countryCode);

  const city = normalizeSearch(filters.city);

  const fromTimestamp = toTimestamp(filters.fromDate);
  const toTimestampValue = toEndOfDayTimestamp(filters.toDate);

  return sessions.filter((session) => {
    // -------------------------------------------------------------------------
    // Search
    // -------------------------------------------------------------------------

    if (search) {
      const searchableValues = [
        session.publicId,
        session.identityPublicId,
        session.devicePublicId,
        session.tokenFamilyPublicId,
        session.replacedBySessionPublicId,
        session.ipAddress,
        session.userAgent,
        session.countryCode,
        session.city,
        session.status,
        session.revokedReason,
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
    // Status
    // -------------------------------------------------------------------------

    if (
      filters.status !== 'ALL' &&
      session.status !== filters.status
    ) {
      return false;
    }

    // -------------------------------------------------------------------------
    // Identity
    // -------------------------------------------------------------------------

    if (
      identityPublicId &&
      !session.identityPublicId
        .toLowerCase()
        .includes(identityPublicId)
    ) {
      return false;
    }

    // -------------------------------------------------------------------------
    // Device
    // -------------------------------------------------------------------------

    if (
      devicePublicId &&
      !session.devicePublicId
        ?.toLowerCase()
        .includes(devicePublicId)
    ) {
      return false;
    }

    // -------------------------------------------------------------------------
    // Country
    // -------------------------------------------------------------------------

    if (
      countryCode &&
      !session.countryCode
        ?.toLowerCase()
        .includes(countryCode)
    ) {
      return false;
    }

    // -------------------------------------------------------------------------
    // City
    // -------------------------------------------------------------------------

    if (
      city &&
      !session.city
        ?.toLowerCase()
        .includes(city)
    ) {
      return false;
    }

    // -------------------------------------------------------------------------
    // Creation Date Range
    // -------------------------------------------------------------------------

    const createdAt = toTimestamp(session.createdAt);

    if (
      fromTimestamp !== undefined &&
      (createdAt === undefined || createdAt < fromTimestamp)
    ) {
      return false;
    }

    if (
      toTimestampValue !== undefined &&
      (createdAt === undefined || createdAt > toTimestampValue)
    ) {
      return false;
    }

    return true;
  });
}

// =============================================================================
// Hook
// =============================================================================

export function useAdminSessionFilters(
  initialFilters: AdminSessionFilters =
    ADMIN_SESSION_FILTERS_INITIAL_STATE,
) {
  const [filters, setFilters] =
    useState<AdminSessionFilters>(initialFilters);

  /**
   * Merge partial changes into the current filter state.
   */
  const updateFilters = (
    updates: Partial<AdminSessionFilters>,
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
    nextFilters: AdminSessionFilters,
  ): void => {
    setFilters(nextFilters);
  };

  /**
   * Clear all active filters.
   */
  const resetFilters = (): void => {
    setFilters(ADMIN_SESSION_FILTERS_INITIAL_STATE);
  };

  /**
   * Apply the current filters to supplied records.
   */
  const applyFilters = (
    sessions: readonly AdminSession[],
  ): AdminSession[] =>
    filterAdminSessions(sessions, filters);

  return {
    filters,

    setFilters: replaceFilters,
    updateFilters,
    resetFilters,

    applyFilters,
  };
}
