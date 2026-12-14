
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Admin Platform Ownership Audit Events Page
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Retrieve platform ownership audit events.
// - Display the audit-event directory.
// - Support local text search.
// - Filter events by event type and creation date.
// - Sort events newest first.
// - Support manual refresh.
// - Preserve loaded records during background refresh failures.
//
// Security boundaries:
// - This page is read-only.
// - Audit events are historical records.
// - No ownership mutations are performed here.
// - Audit history must not be treated as an authorization mechanism.
//
// -----------------------------------------------------------------------------

import { useMemo, useState } from 'react';

import { RefreshCw, ShieldCheck } from 'lucide-react';

import { Button } from '@/components/ui';

import {
  AdminPlatformOwnershipAuditEventType,
} from '@/features/admin/platform-ownership/models';

import type {
  AdminPlatformOwnershipAuditEventModel,
} from '@/features/admin/platform-ownership/models';

import {
  useAdminPlatformOwnershipAuditEvents,
} from '@/features/admin/platform-ownership/hooks';

import {
  AdminPlatformOwnershipAuditEventFilters,
  AdminPlatformOwnershipAuditEventTable,
} from '@/features/admin/platform-ownership/components/audit-events';

import {
  AdminPlatformOwnershipErrorState,
  AdminPlatformOwnershipLoadingState,
  AdminPlatformOwnershipSectionHeader,
} from '@/features/admin/platform-ownership/components/shared';

// =============================================================================
// Types
// =============================================================================

type AuditEventTypeFilter =
  | AdminPlatformOwnershipAuditEventType
  | 'ALL';

export interface AdminPlatformOwnershipAuditEventsPageProps {
  /**
   * Called when an audit event is selected.
   */
  onSelectEvent?: (event: AdminPlatformOwnershipAuditEventModel) => void;

  /**
   * Additional root element classes.
   */
  className?: string;
}

// =============================================================================
// Constants
// =============================================================================

const ALL_EVENT_TYPES: AuditEventTypeFilter = 'ALL';

// =============================================================================
// Helpers
// =============================================================================

/**
 * Sort audit events by creation date, newest first.
 *
 * Invalid dates are placed after valid dates.
 */
function sortByNewest(
  events: AdminPlatformOwnershipAuditEventModel[],
): AdminPlatformOwnershipAuditEventModel[] {
  return [...events].sort((first, second) => {
    const firstTime = new Date(first.createdAt).getTime();
    const secondTime = new Date(second.createdAt).getTime();

    const firstIsValid = Number.isFinite(firstTime);
    const secondIsValid = Number.isFinite(secondTime);

    if (!firstIsValid && !secondIsValid) {
      return 0;
    }

    if (!firstIsValid) {
      return 1;
    }

    if (!secondIsValid) {
      return -1;
    }

    return secondTime - firstTime;
  });
}

/**
 * Check whether an audit event matches the search query.
 */
function matchesSearch(
  event: AdminPlatformOwnershipAuditEventModel,
  search: string,
): boolean {
  const query = search.trim().toLowerCase();

  if (!query) {
    return true;
  }

  const searchableValues: unknown[] = [
    event.publicId,
    event.type,
    event.actorIdentityPublicId,
    event.previousOwnerIdentityPublicId,
    event.newOwnerIdentityPublicId,
    event.changeRequestPublicId,
    event.reason,
    event.metadata ? JSON.stringify(event.metadata) : undefined,
  ];

  return searchableValues.some(
    (value) =>
      typeof value === 'string' &&
      value.toLowerCase().includes(query),
  );
}

/**
 * Check whether an event falls within the selected creation-date range.
 *
 * Dates are compared in YYYY-MM-DD format.
 */
function matchesDateRange(
  event: AdminPlatformOwnershipAuditEventModel,
  fromDate: string,
  toDate: string,
): boolean {
  const createdDate = event.createdAt.slice(0, 10);

  if (!/^\d{4}-\d{2}-\d{2}$/.test(createdDate)) {
    return false;
  }

  if (fromDate && createdDate < fromDate) {
    return false;
  }

  if (toDate && createdDate > toDate) {
    return false;
  }

  return true;
}

// =============================================================================
// Page
// =============================================================================

export function AdminPlatformOwnershipAuditEventsPage({
  onSelectEvent,
  className,
}: AdminPlatformOwnershipAuditEventsPageProps) {
  // ---------------------------------------------------------------------------
  // Query
  // ---------------------------------------------------------------------------

  const auditEventsQuery = useAdminPlatformOwnershipAuditEvents();

  const events = auditEventsQuery.data ?? [];

  // ---------------------------------------------------------------------------
  // Filter state
  // ---------------------------------------------------------------------------

  const [search, setSearch] = useState('');

  const [type, setType] =
    useState<AuditEventTypeFilter>(ALL_EVENT_TYPES);

  const [fromDate, setFromDate] = useState('');

  const [toDate, setToDate] = useState('');

  // ---------------------------------------------------------------------------
  // Query state
  // ---------------------------------------------------------------------------

  const isLoading = auditEventsQuery.isLoading;

  const isFetching = auditEventsQuery.isFetching;

  const hasInitialError =
    auditEventsQuery.isError && auditEventsQuery.data === undefined;

  const hasBackgroundError =
    auditEventsQuery.isError && auditEventsQuery.data !== undefined;

  // ---------------------------------------------------------------------------
  // Local filtering and sorting
  // ---------------------------------------------------------------------------

  const filteredEvents = useMemo(() => {
    return sortByNewest(events).filter((event) => {
      const matchesSelectedType =
        type === ALL_EVENT_TYPES || event.type === type;

      return (
        matchesSelectedType &&
        matchesSearch(event, search) &&
        matchesDateRange(event, fromDate, toDate)
      );
    });
  }, [events, type, search, fromDate, toDate]);

  // ---------------------------------------------------------------------------
  // Filter reset
  // ---------------------------------------------------------------------------

  const hasActiveFilters =
    Boolean(search.trim()) ||
    type !== ALL_EVENT_TYPES ||
    Boolean(fromDate) ||
    Boolean(toDate);

  const handleResetFilters = () => {
    setSearch('');
    setType(ALL_EVENT_TYPES);
    setFromDate('');
    setToDate('');
  };

  // ---------------------------------------------------------------------------
  // Refresh
  // ---------------------------------------------------------------------------

  const handleRefresh = async () => {
    await auditEventsQuery.refetch();
  };

  // ---------------------------------------------------------------------------
  // Event selection
  // ---------------------------------------------------------------------------

  const handleSelectEvent = (
    event: AdminPlatformOwnershipAuditEventModel,
  ) => {
    onSelectEvent?.(event);
  };

  // ---------------------------------------------------------------------------
  // Initial loading
  // ---------------------------------------------------------------------------

  if (isLoading) {
    return (
      <AdminPlatformOwnershipLoadingState
        label="Loading ownership audit events..."
        showDetails
        className={className}
      />
    );
  }

  // ---------------------------------------------------------------------------
  // Initial error
  // ---------------------------------------------------------------------------

  if (hasInitialError) {
    return (
      <AdminPlatformOwnershipErrorState
        title="Unable to load audit events"
        description="We could not retrieve the platform ownership audit history. Please try again."
        retryAction={{
          label: 'Try again',
          onClick: handleRefresh,
        }}
        className={className}
      />
    );
  }

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <div className={className}>
      {/* ------------------------------------------------------------------- */}
      {/* Header                                                              */}
      {/* ------------------------------------------------------------------- */}

      <AdminPlatformOwnershipSectionHeader
        eyebrow="Platform ownership"
        title="Audit events"
        description="Review the recorded history of platform ownership activities and security-related events."
        badgeLabel="Audit history"
        badgeVariant="brand"
        actions={
          <Button
            type="button"
            variant="outline"
            size="sm"
            leadingIcon={<RefreshCw className="h-4 w-4" />}
            loading={isFetching}
            disabled={isFetching}
            onClick={handleRefresh}
          >
            Refresh
          </Button>
        }
      />

      {/* ------------------------------------------------------------------- */}
      {/* Audit protection notice                                             */}
      {/* ------------------------------------------------------------------- */}

      <div className="mb-6 flex items-start gap-3 rounded-lg border border-[var(--border)] bg-[var(--card)] p-4">
        <div className="mt-0.5 text-[var(--muted-foreground)]">
          <ShieldCheck className="h-5 w-5" />
        </div>

        <div>
          <p className="text-sm font-semibold text-[var(--foreground)]">
            Ownership audit trail
          </p>

          <p className="mt-1 text-sm leading-6 text-[var(--muted-foreground)]">
            These records provide a historical view of ownership-related
            activities, including requests, approvals, rejections,
            cancellations, transfers, and protection events.
            Audit records are presented for review and are not editable
            through this page.
          </p>
        </div>
      </div>

      {/* ------------------------------------------------------------------- */}
      {/* Background refresh error                                            */}
      {/* ------------------------------------------------------------------- */}

      {hasBackgroundError && (
        <div
          role="status"
          className="mb-6 flex flex-col gap-3 rounded-lg border border-[var(--warning)]/30 bg-[var(--warning-soft)] p-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div>
            <p className="text-sm font-medium text-[var(--foreground)]">
              Unable to refresh audit events.
            </p>

            <p className="mt-1 text-sm text-[var(--muted-foreground)]">
              Previously loaded audit records are still displayed.
            </p>
          </div>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleRefresh}
            disabled={isFetching}
            loading={isFetching}
          >
            Retry refresh
          </Button>
        </div>
      )}

      {/* ------------------------------------------------------------------- */}
      {/* Filters                                                             */}
      {/* ------------------------------------------------------------------- */}

      <section className="mb-6">
        <AdminPlatformOwnershipAuditEventFilters
          search={search}
          type={type}
          fromDate={fromDate}
          toDate={toDate}
          onSearchChange={setSearch}
          onTypeChange={setType}
          onFromDateChange={setFromDate}
          onToDateChange={setToDate}
          onReset={handleResetFilters}
        />
      </section>

      {/* ------------------------------------------------------------------- */}
      {/* Results summary                                                     */}
      {/* ------------------------------------------------------------------- */}

      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-[var(--muted-foreground)]">
          Showing{' '}
          <span className="font-medium text-[var(--foreground)]">
            {filteredEvents.length}
          </span>{' '}
          of{' '}
          <span className="font-medium text-[var(--foreground)]">
            {events.length}
          </span>{' '}
          audit events
        </p>

        {hasActiveFilters && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={handleResetFilters}
          >
            Clear filters
          </Button>
        )}
      </div>

      {/* ------------------------------------------------------------------- */}
      {/* Audit event table                                                   */}
      {/* ------------------------------------------------------------------- */}

      <AdminPlatformOwnershipAuditEventTable
        events={filteredEvents}
        onSelectEvent={handleSelectEvent}
      />
    </div>
  );
}

export default AdminPlatformOwnershipAuditEventsPage;
