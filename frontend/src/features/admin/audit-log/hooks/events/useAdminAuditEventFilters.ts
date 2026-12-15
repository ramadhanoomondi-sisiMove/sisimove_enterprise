
/* -----------------------------------------------------------------------------
 *
 * sisiMove — useAdminAuditEventFilters
 *
 * -----------------------------------------------------------------------------
 *
 * React state hook for managing Admin Audit Event filters.
 *
 * Responsibilities:
 * - Maintain audit-event filter state.
 * - Update individual filter fields.
 * - Update multiple filter fields.
 * - Reset filters.
 * - Manage validated pagination state.
 * - Return a filter object for useAdminAuditEvents.
 *
 * Non-responsibilities:
 * - Fetching audit events.
 * - HTTP execution.
 * - Query caching.
 * - Authentication.
 *
 * -----------------------------------------------------------------------------
 */

'use client';

import {
  useCallback,
  useState,
} from 'react';

import type {
  AdminAuditEventFilter,
} from '../../api';

import {
  ADMIN_AUDIT_EVENT_PAGINATION,
} from '../../api';


// =============================================================================
// Types
// =============================================================================

export type AdminAuditEventFilterField =
  keyof AdminAuditEventFilter;


/**
 * Public return contract for the audit-event filter hook.
 */
export interface UseAdminAuditEventFiltersResult {
  readonly filters: AdminAuditEventFilter;

  readonly setFilters: (
    filters: AdminAuditEventFilter,
  ) => void;

  readonly updateFilters: (
    updates: Partial<AdminAuditEventFilter>,
  ) => void;

  readonly setFilterField: <
    K extends AdminAuditEventFilterField,
  >(
    field: K,
    value: AdminAuditEventFilter[K] | undefined,
  ) => void;

  readonly clearFilterField: (
    field: AdminAuditEventFilterField,
  ) => void;

  readonly resetFilters: () => void;

  readonly setPage: (page: number) => void;

  readonly setPageSize: (pageSize: number) => void;
}


// =============================================================================
// Initial State
// =============================================================================

const INITIAL_FILTERS: AdminAuditEventFilter = {
  page: ADMIN_AUDIT_EVENT_PAGINATION.DEFAULT_PAGE,

  pageSize:
    ADMIN_AUDIT_EVENT_PAGINATION.DEFAULT_PAGE_SIZE,
};


// =============================================================================
// Validation
// =============================================================================

/**
 * Validate a positive safe integer.
 */
function requirePositiveInteger(
  value: number,
  field: string,
): number {
  if (
    !Number.isSafeInteger(value) ||
    value < 1
  ) {
    throw new Error(
      `${field} must be a positive safe integer.`,
    );
  }

  return value;
}


/**
 * Validate the requested event page size.
 *
 * The backend accepts a maximum of 100 records per page.
 */
function requireValidPageSize(
  pageSize: number,
): number {
  const normalizedPageSize = requirePositiveInteger(
    pageSize,
    'pageSize',
  );

  if (
    normalizedPageSize >
    ADMIN_AUDIT_EVENT_PAGINATION.MAX_PAGE_SIZE
  ) {
    throw new Error(
      `pageSize cannot exceed ${ADMIN_AUDIT_EVENT_PAGINATION.MAX_PAGE_SIZE}.`,
    );
  }

  return normalizedPageSize;
}


/**
 * Resolve and validate a page size.
 */
function resolvePageSize(
  pageSize: number | undefined,
): number {
  return requireValidPageSize(
    pageSize ??
    ADMIN_AUDIT_EVENT_PAGINATION.DEFAULT_PAGE_SIZE,
  );
}


// =============================================================================
// Hook
// =============================================================================

/**
 * Manage audit-event filters and pagination.
 */
export function useAdminAuditEventFilters():
UseAdminAuditEventFiltersResult {
  const [filters, setFiltersState] =
    useState<AdminAuditEventFilter>(INITIAL_FILTERS);


  // ===========================================================================
  // Set Complete Filter State
  // ===========================================================================

  /**
   * Replace the complete filter state.
   *
   * Pagination restarts from the first page.
   * The supplied page size is retained after validation.
   */
  const setFilters = useCallback(
    (nextFilters: AdminAuditEventFilter): void => {
      const pageSize = resolvePageSize(
        nextFilters.pageSize,
      );

      setFiltersState({
        ...nextFilters,

        page:
          ADMIN_AUDIT_EVENT_PAGINATION.DEFAULT_PAGE,

        pageSize,
      });
    },
    [],
  );


  // ===========================================================================
  // Update Multiple Filters
  // ===========================================================================

  /**
   * Update multiple filter fields.
   *
   * Changing filters always resets the current page.
   * Existing page size is retained unless a new one is supplied.
   */
  const updateFilters = useCallback(
    (updates: Partial<AdminAuditEventFilter>): void => {
      setFiltersState((current) => {
        const nextPageSize = resolvePageSize(
          updates.pageSize ?? current.pageSize,
        );

        return {
          ...current,
          ...updates,

          page:
            ADMIN_AUDIT_EVENT_PAGINATION.DEFAULT_PAGE,

          pageSize: nextPageSize,
        };
      });
    },
    [],
  );


  // ===========================================================================
  // Update Individual Filter
  // ===========================================================================

  /**
   * Update an individual filter field.
   *
   * Undefined values remove the field.
   * Changing a filter resets pagination.
   */
  const setFilterField = useCallback(
    <K extends AdminAuditEventFilterField>(
      field: K,
      value: AdminAuditEventFilter[K] | undefined,
    ): void => {
      setFiltersState((current) => {
        const next = { ...current };

        if (value === undefined) {
          delete next[field];
        } else if (field === 'pageSize') {
          Object.assign(next, {
            pageSize: requireValidPageSize(
              value as number,
            ),
          });
        } else {
          Object.assign(next, {
            [field]: value,
          });
        }

        next.page =
          ADMIN_AUDIT_EVENT_PAGINATION.DEFAULT_PAGE;

        if (next.pageSize === undefined) {
          next.pageSize =
            ADMIN_AUDIT_EVENT_PAGINATION.DEFAULT_PAGE_SIZE;
        }

        return next;
      });
    },
    [],
  );


  // ===========================================================================
  // Clear Individual Filter
  // ===========================================================================

  /**
   * Clear an individual filter field.
   */
  const clearFilterField = useCallback(
    (field: AdminAuditEventFilterField): void => {
      setFiltersState((current) => {
        const next = { ...current };

        delete next[field];

        next.page =
          ADMIN_AUDIT_EVENT_PAGINATION.DEFAULT_PAGE;

        if (next.pageSize === undefined) {
          next.pageSize =
            ADMIN_AUDIT_EVENT_PAGINATION.DEFAULT_PAGE_SIZE;
        }

        return next;
      });
    },
    [],
  );


  // ===========================================================================
  // Reset Filters
  // ===========================================================================

  /**
   * Restore the initial filter state.
   */
  const resetFilters = useCallback((): void => {
    setFiltersState({
      ...INITIAL_FILTERS,
    });
  }, []);


  // ===========================================================================
  // Pagination
  // ===========================================================================

  /**
   * Navigate to a specific page.
   */
  const setPage = useCallback(
    (page: number): void => {
      const normalizedPage = requirePositiveInteger(
        page,
        'page',
      );

      setFiltersState((current) => ({
        ...current,
        page: normalizedPage,
      }));
    },
    [],
  );


  /**
   * Change page size.
   *
   * Changing page size resets pagination to page one.
   */
  const setPageSize = useCallback(
    (pageSize: number): void => {
      const normalizedPageSize = requireValidPageSize(
        pageSize,
      );

      setFiltersState((current) => ({
        ...current,

        page:
          ADMIN_AUDIT_EVENT_PAGINATION.DEFAULT_PAGE,

        pageSize: normalizedPageSize,
      }));
    },
    [],
  );


  // ===========================================================================
  // Return
  // ===========================================================================

  return {
    filters,

    setFilters,

    updateFilters,

    setFilterField,

    clearFilterField,

    resetFilters,

    setPage,

    setPageSize,
  };
}


// =============================================================================
// Default Export
// =============================================================================

export default useAdminAuditEventFilters;
