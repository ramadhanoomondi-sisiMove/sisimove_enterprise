
'use client';

// -----------------------------------------------------------------------------
// sisiMove Admin — OTP Challenge Filters Hook
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Manage OTP Challenge directory filters.
// - Manage client-side sorting.
// - Manage client-side pagination.
// - Return the filtered directory result.
//
// Architecture:
// - Filtering and pagination are performed locally.
// - No backend query parameters are generated.
// - Server data is supplied by useAdminOtpChallenges.
// - React state manages the current time used for expiration filtering.
//
// IMPORTANT:
// The directory contains only the active challenges returned by the backend.
// -----------------------------------------------------------------------------

import { useEffect, useMemo, useState } from 'react';

import {
  DEFAULT_ADMIN_OTP_CHALLENGE_DIRECTORY_STATE,
} from '../models/admin-otp-challenge-filters.model';

import {
  AdminOtpChallengeSortDirection,
  AdminOtpChallengeSortField,
} from '../models/admin-otp-challenge.enums';

import type {
  AdminOtpChallengeDirectoryState,
  AdminOtpChallengeFilters,
  AdminOtpChallengeSort,
} from '../models/admin-otp-challenge-filters.model';

import type {
  AdminOtpChallengeDirectoryResult,
} from '../models/admin-otp-challenge-query.model';

import type {
  AdminOtpChallenge,
} from '../models/admin-otp-challenge.model';

// =============================================================================
// Hook Result
// =============================================================================

export interface UseAdminOtpChallengeFiltersResult {
  readonly filters: AdminOtpChallengeFilters;
  readonly sort: AdminOtpChallengeSort;
  readonly page: number;
  readonly pageSize: number;

  readonly directory: AdminOtpChallengeDirectoryResult;

  readonly setSearch: (search: string) => void;

  readonly setStatus: (
    status: AdminOtpChallengeFilters['status'],
  ) => void;

  readonly setPurpose: (
    purpose: AdminOtpChallengeFilters['purpose'],
  ) => void;

  readonly setCreatedFrom: (date: string | null) => void;

  readonly setCreatedTo: (date: string | null) => void;

  readonly setExpired: (
    expired: AdminOtpChallengeFilters['expired'],
  ) => void;

  readonly setSort: (sort: AdminOtpChallengeSort) => void;

  readonly setPage: (page: number) => void;

  readonly setPageSize: (pageSize: number) => void;

  readonly resetFilters: () => void;

  readonly resetDirectory: () => void;
}

// =============================================================================
// Filtering Helpers
// =============================================================================

function matchesSearch(
  challenge: AdminOtpChallenge,
  search: string,
): boolean {
  const normalizedSearch = search.trim().toLowerCase();

  if (!normalizedSearch) {
    return true;
  }

  return (
    challenge.publicId.toLowerCase().includes(normalizedSearch) ||
    challenge.identityPublicId.toLowerCase().includes(normalizedSearch)
  );
}

// =============================================================================
// Created Date Filtering
// =============================================================================

function matchesCreatedDateRange(
  challenge: AdminOtpChallenge,
  filters: AdminOtpChallengeFilters,
): boolean {
  const createdAt = new Date(challenge.createdAt).getTime();

  if (filters.createdFrom) {
    const from = new Date(filters.createdFrom).getTime();

    if (Number.isFinite(from) && createdAt < from) {
      return false;
    }
  }

  if (filters.createdTo) {
    const to = new Date(filters.createdTo);

    if (Number.isFinite(to.getTime())) {
      // Treat a date-only upper bound as inclusive for the whole day.
      if (/^\d{4}-\d{2}-\d{2}$/.test(filters.createdTo)) {
        to.setHours(23, 59, 59, 999);
      }

      if (createdAt > to.getTime()) {
        return false;
      }
    }
  }

  return true;
}

// =============================================================================
// Expiration Filtering
// =============================================================================

function matchesExpiration(
  challenge: AdminOtpChallenge,
  expired: AdminOtpChallengeFilters['expired'],
  now: number,
): boolean {
  if (expired === null) {
    return true;
  }

  const expiresAt = new Date(challenge.expiresAt).getTime();

  const isExpired = expiresAt <= now;

  return expired ? isExpired : !isExpired;
}

// =============================================================================
// Sorting Helpers
// =============================================================================

function compareChallenges(
  first: AdminOtpChallenge,
  second: AdminOtpChallenge,
  sort: AdminOtpChallengeSort,
): number {
  let comparison = 0;

  switch (sort.field) {
    case AdminOtpChallengeSortField.CREATED_AT:
      comparison =
        new Date(first.createdAt).getTime() -
        new Date(second.createdAt).getTime();
      break;

    case AdminOtpChallengeSortField.UPDATED_AT:
      comparison =
        new Date(first.updatedAt).getTime() -
        new Date(second.updatedAt).getTime();
      break;

    case AdminOtpChallengeSortField.EXPIRES_AT:
      comparison =
        new Date(first.expiresAt).getTime() -
        new Date(second.expiresAt).getTime();
      break;

    case AdminOtpChallengeSortField.ATTEMPTS:
      comparison = first.attempts - second.attempts;
      break;

    default:
      comparison = 0;
  }

  return sort.direction === AdminOtpChallengeSortDirection.ASC
    ? comparison
    : -comparison;
}

// =============================================================================
// Hook
// =============================================================================

export function useAdminOtpChallengeFilters(
  challenges: readonly AdminOtpChallenge[],
): UseAdminOtpChallengeFiltersResult {
  // ===========================================================================
  // Directory State
  // ===========================================================================

  const [directoryState, setDirectoryState] =
    useState<AdminOtpChallengeDirectoryState>(
      DEFAULT_ADMIN_OTP_CHALLENGE_DIRECTORY_STATE,
    );

  const { filters, sort, pagination } = directoryState;

  // ===========================================================================
  // Current Time
  // ===========================================================================

  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    // Schedule initialization outside the render phase.
    // This avoids calling Date.now() during rendering or
    // synchronously updating state inside the effect.
    const timeoutId = window.setTimeout(() => {
      setNow(Date.now());
    }, 0);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, []);

  // ===========================================================================
  // Filter Updates
  // ===========================================================================

  const updateFilters = (
    updates: Partial<AdminOtpChallengeFilters>,
  ): void => {
    setDirectoryState((current) => ({
      ...current,

      filters: {
        ...current.filters,
        ...updates,
      },

      pagination: {
        ...current.pagination,
        page: 1,
      },
    }));
  };

  const setSearch = (search: string): void => {
    updateFilters({ search });
  };

  const setStatus = (
    status: AdminOtpChallengeFilters['status'],
  ): void => {
    updateFilters({ status });
  };

  const setPurpose = (
    purpose: AdminOtpChallengeFilters['purpose'],
  ): void => {
    updateFilters({ purpose });
  };

  const setCreatedFrom = (date: string | null): void => {
    updateFilters({ createdFrom: date });
  };

  const setCreatedTo = (date: string | null): void => {
    updateFilters({ createdTo: date });
  };

  const setExpired = (
    expired: AdminOtpChallengeFilters['expired'],
  ): void => {
    updateFilters({ expired });
  };

  // ===========================================================================
  // Sort Updates
  // ===========================================================================

  const setSort = (nextSort: AdminOtpChallengeSort): void => {
    setDirectoryState((current) => ({
      ...current,

      sort: nextSort,

      pagination: {
        ...current.pagination,
        page: 1,
      },
    }));
  };

  // ===========================================================================
  // Pagination Updates
  // ===========================================================================

  const setPage = (page: number): void => {
    setDirectoryState((current) => ({
      ...current,

      pagination: {
        ...current.pagination,
        page: Math.max(1, page),
      },
    }));
  };

  const setPageSize = (pageSize: number): void => {
    setDirectoryState((current) => ({
      ...current,

      pagination: {
        page: 1,
        pageSize: Math.max(1, pageSize),
      },
    }));
  };

  // ===========================================================================
  // Reset
  // ===========================================================================

  const resetFilters = (): void => {
    setDirectoryState((current) => ({
      ...current,

      filters: {
        ...DEFAULT_ADMIN_OTP_CHALLENGE_DIRECTORY_STATE.filters,
      },

      pagination: {
        ...current.pagination,
        page: 1,
      },
    }));
  };

  const resetDirectory = (): void => {
    setDirectoryState({
      ...DEFAULT_ADMIN_OTP_CHALLENGE_DIRECTORY_STATE,

      filters: {
        ...DEFAULT_ADMIN_OTP_CHALLENGE_DIRECTORY_STATE.filters,
      },

      sort: {
        ...DEFAULT_ADMIN_OTP_CHALLENGE_DIRECTORY_STATE.sort,
      },

      pagination: {
        ...DEFAULT_ADMIN_OTP_CHALLENGE_DIRECTORY_STATE.pagination,
      },
    });
  };

  // ===========================================================================
  // Filter, Sort and Paginate
  // ===========================================================================

  const directory = useMemo<AdminOtpChallengeDirectoryResult>(() => {
    const filtered = challenges
      .filter((challenge) => {
        // Search
        if (!matchesSearch(challenge, filters.search)) {
          return false;
        }

        // Status
        if (
          filters.status !== null &&
          challenge.status !== filters.status
        ) {
          return false;
        }

        // Purpose
        if (
          filters.purpose !== null &&
          challenge.purpose !== filters.purpose
        ) {
          return false;
        }

        // Creation date range
        if (!matchesCreatedDateRange(challenge, filters)) {
          return false;
        }

        // Expiration
        if (filters.expired !== null) {
          // Do not apply expiration filtering until the clock
          // has been initialized after mounting.
          if (now === null) {
            return false;
          }

          if (!matchesExpiration(challenge, filters.expired, now)) {
            return false;
          }
        }

        return true;
      })
      .sort((first, second) =>
        compareChallenges(first, second, sort),
      );

    // =========================================================================
    // Pagination
    // =========================================================================

    const totalItems = filtered.length;

    const totalPages = Math.ceil(
      totalItems / pagination.pageSize,
    );

    const currentPage = Math.min(
      pagination.page,
      Math.max(1, totalPages),
    );

    const startIndex =
      (currentPage - 1) * pagination.pageSize;

    return {
      items: filtered.slice(
        startIndex,
        startIndex + pagination.pageSize,
      ),

      totalItems,

      totalPages,

      currentPage,

      pageSize: pagination.pageSize,

      hasPreviousPage: currentPage > 1,

      hasNextPage: currentPage < totalPages,
    };
  }, [
    challenges,
    filters,
    sort,
    pagination,
    now,
  ]);

  // ===========================================================================
  // Result
  // ===========================================================================

  return {
    filters,

    sort,

    page: pagination.page,

    pageSize: pagination.pageSize,

    directory,

    setSearch,

    setStatus,

    setPurpose,

    setCreatedFrom,

    setCreatedTo,

    setExpired,

    setSort,

    setPage,

    setPageSize,

    resetFilters,

    resetDirectory,
  };
}
