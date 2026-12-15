
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Admin Audit Event Details Page
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Retrieve an individual audit event.
// - Display the audit event header.
// - Display safe audit event details.
// - Handle loading, error, and missing-identifier states.
// - Allow navigation back to the audit event directory.
//
// Architectural boundaries:
// - The page handles route parameters and presentation.
// - The query hook owns server-state fetching and caching.
// - The API layer owns HTTP communication and response mapping.
// - The backend owns authorization and data access.
// - No audit event mutations are performed here.
// - Raw StoredEvent payloads and unrestricted ownership metadata
//   are never exposed.
//
// -----------------------------------------------------------------------------

import { useCallback } from 'react';

import {
  useParams,
  useRouter,
} from 'next/navigation';

import {
  Button,
} from '@/components/ui';

import {
  cn,
} from '@/foundation/utils/cn';

import {
  AdminAuditEventDetails,
  AdminAuditEventHeader,
} from '../components/events';

import {
  useAdminAuditEventDetails,
} from '../hooks/events/useAdminAuditEventDetails';

// =============================================================================
// Component
// =============================================================================

export function AdminAuditEventDetailsPage() {
  const router = useRouter();

  const params = useParams<{
    publicId: string;
  }>();

  // ===========================================================================
  // Route Parameters
  // ===========================================================================

  const publicId = params.publicId?.trim() ?? '';

  // ===========================================================================
  // Audit Event Query
  // ===========================================================================

  const {
    data: event,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useAdminAuditEventDetails(
    publicId.length > 0 ? publicId : undefined,
  );

  // ===========================================================================
  // Navigation
  // ===========================================================================

  const handleBack = useCallback((): void => {
    router.push('/admin/audit-log/events');
  }, [router]);

  const handleRetry = useCallback((): void => {
    void refetch();
  }, [refetch]);

  // ===========================================================================
  // Invalid Identifier
  // ===========================================================================

  if (!publicId) {
    return (
      <main className="min-w-0 space-y-6">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={handleBack}
        >
          Back to audit events
        </Button>

        <section
          role="alert"
          className={cn(
            'rounded-lg border border-[var(--border)]',
            'bg-[var(--surface)] p-6',
          )}
        >
          <h1 className="text-lg font-semibold text-[var(--foreground)]">
            Invalid audit event identifier
          </h1>

          <p className="mt-2 text-sm text-[var(--foreground-secondary)]">
            A valid audit event public identifier is required.
          </p>
        </section>
      </main>
    );
  }

  // ===========================================================================
  // Render
  // ===========================================================================

  return (
    <main className="min-w-0 space-y-6">

      {/* ------------------------------------------------------------------ */}
      {/* Page Navigation                                                    */}
      {/* ------------------------------------------------------------------ */}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={handleBack}
        >
          Back to audit events
        </Button>

        {!isLoading && !isError && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleRetry}
            disabled={isFetching}
          >
            {isFetching ? 'Refreshing...' : 'Refresh'}
          </Button>
        )}
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* Page Heading                                                       */}
      {/* ------------------------------------------------------------------ */}

      <header className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">
          Audit event details
        </h1>

        <p className="text-sm text-[var(--foreground-secondary)]">
          Review the recorded information for this platform event.
        </p>
      </header>

      {/* ------------------------------------------------------------------ */}
      {/* Loading State                                                      */}
      {/* ------------------------------------------------------------------ */}

      {isLoading && (
        <section
          role="status"
          aria-live="polite"
          className={cn(
            'rounded-lg border border-[var(--border)]',
            'bg-[var(--surface)] p-6',
          )}
        >
          <div className="space-y-4">
            <div className="h-5 w-48 animate-pulse rounded bg-[var(--background-muted)]" />

            <div className="h-4 w-72 max-w-full animate-pulse rounded bg-[var(--background-muted)]" />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="h-20 animate-pulse rounded-lg bg-[var(--background-muted)]" />
              <div className="h-20 animate-pulse rounded-lg bg-[var(--background-muted)]" />
              <div className="h-20 animate-pulse rounded-lg bg-[var(--background-muted)]" />
              <div className="h-20 animate-pulse rounded-lg bg-[var(--background-muted)]" />
            </div>
          </div>

          <p className="sr-only">
            Loading audit event details...
          </p>
        </section>
      )}

      {/* ------------------------------------------------------------------ */}
      {/* Error State                                                        */}
      {/* ------------------------------------------------------------------ */}

      {!isLoading && isError && (
        <section
          role="alert"
          className={cn(
            'rounded-lg border border-[var(--danger)]',
            'bg-[var(--danger-soft)] p-6',
          )}
        >
          <h2 className="text-base font-semibold text-[var(--foreground)]">
            Unable to load audit event
          </h2>

          <p className="mt-2 text-sm text-[var(--foreground-secondary)]">
            {error instanceof Error
              ? error.message
              : 'An unexpected error occurred while retrieving this audit event.'}
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleRetry}
              disabled={isFetching}
            >
              Try again
            </Button>

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleBack}
            >
              Back to audit events
            </Button>
          </div>
        </section>
      )}

      {/* ------------------------------------------------------------------ */}
      {/* Event Details                                                      */}
      {/* ------------------------------------------------------------------ */}

      {!isLoading && !isError && event && (
        <div className="space-y-6">

          {/* Event Header */}

          <section aria-label="Audit event summary">
            <AdminAuditEventHeader
              event={event}
            />
          </section>

          {/* Safe Event Details */}

          <section aria-label="Audit event information">
            <AdminAuditEventDetails
              event={event}
            />
          </section>

        </div>
      )}

      {/* ------------------------------------------------------------------ */}
      {/* Missing Event State                                                */}
      {/* ------------------------------------------------------------------ */}

      {!isLoading && !isError && !event && (
        <section
          role="status"
          className={cn(
            'rounded-lg border border-[var(--border)]',
            'bg-[var(--surface)] p-6',
          )}
        >
          <h2 className="text-base font-semibold text-[var(--foreground)]">
            Audit event not found
          </h2>

          <p className="mt-2 text-sm text-[var(--foreground-secondary)]">
            No audit event was returned for the supplied public identifier.
          </p>

          <div className="mt-4">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleBack}
            >
              Back to audit events
            </Button>
          </div>
        </section>
      )}

    </main>
  );
}

// =============================================================================
// Default Export
// =============================================================================

export default AdminAuditEventDetailsPage;
