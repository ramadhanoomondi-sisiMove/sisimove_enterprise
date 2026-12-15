// -----------------------------------------------------------------------------
// sisiMove — Admin Audit Log Summary Cards
// -----------------------------------------------------------------------------
//
// Displays high-level Audit Log statistics.
//
// Responsibilities:
// - Display the total number of recorded events.
// - Display the number of events recorded today.
// - Display event distribution by category.
// - Display the latest recorded event timestamp.
// - Support a loading presentation.
//
// Design principles:
// - Presentational component.
// - No API requests.
// - No internal state.
// - Uses the existing AdminAuditStatistics model.
// - Does not expose raw audit event payloads or metadata.
//
// -----------------------------------------------------------------------------

import { cn } from '@/foundation/utils/cn';

import type {
  AdminAuditStatistics,
} from '../../models';

import {
  AdminAuditEventCategory,
} from '../../models/enums';

// =============================================================================
// Component Props
// =============================================================================

export interface AdminAuditLogSummaryCardsProps {
  /**
   * Audit Log statistics returned by the statistics endpoint.
   */
  statistics: AdminAuditStatistics;

  /**
   * Indicates whether statistics are loading.
   */
  isLoading?: boolean;

  /**
   * Optional additional CSS classes.
   */
  className?: string;
}

// =============================================================================
// Formatting
// =============================================================================

const numberFormatter = new Intl.NumberFormat('en-KE');

function formatNumber(value: number): string {
  return numberFormatter.format(value);
}

function formatLatestEventDate(value?: string): string {
  if (!value) {
    return 'No events recorded';
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return 'Unavailable';
  }

  return new Intl.DateTimeFormat('en-KE', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(date);
}

// =============================================================================
// Category Configuration
// =============================================================================

const categoryItems = [
  {
    category: AdminAuditEventCategory.DOMAIN,
    label: 'Domain',
  },
  {
    category: AdminAuditEventCategory.INTEGRATION,
    label: 'Integration',
  },
  {
    category: AdminAuditEventCategory.SECURITY,
    label: 'Security',
  },
  {
    category: AdminAuditEventCategory.PLATFORM_OWNERSHIP,
    label: 'Platform ownership',
  },
] as const;

// =============================================================================
// Summary Card
// =============================================================================

interface SummaryCardProps {
  label: string;
  value: string;
  description?: string;
  children?: React.ReactNode;
  className?: string;
}

function SummaryCard({
  label,
  value,
  description,
  children,
  className,
}: SummaryCardProps) {
  return (
    <section
      className={cn(
        'min-w-0 rounded-xl border border-[var(--border)]',
        'bg-[var(--surface)] p-4 sm:p-5',
        className,
      )}
    >
      <p className="text-sm font-medium text-[var(--foreground-secondary)]">
        {label}
      </p>

      <p className="mt-2 break-words text-2xl font-semibold tracking-tight text-[var(--foreground)]">
        {value}
      </p>

      {description ? (
        <p className="mt-1 text-xs text-[var(--foreground-secondary)]">
          {description}
        </p>
      ) : null}

      {children}
    </section>
  );
}

// =============================================================================
// Loading Card
// =============================================================================

function LoadingCard() {
  return (
    <div
      className={cn(
        'min-h-32 animate-pulse rounded-xl border',
        'border-[var(--border)] bg-[var(--surface)] p-5',
      )}
      aria-hidden="true"
    >
      <div className="h-3 w-28 rounded bg-[var(--surface-secondary)]" />
      <div className="mt-4 h-7 w-20 rounded bg-[var(--surface-secondary)]" />
      <div className="mt-3 h-3 w-36 rounded bg-[var(--surface-secondary)]" />
    </div>
  );
}

// =============================================================================
// Component
// =============================================================================

export function AdminAuditLogSummaryCards({
  statistics,
  isLoading = false,
  className,
}: AdminAuditLogSummaryCardsProps) {
  if (isLoading) {
    return (
      <div
        className={cn(
          'grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4',
          className,
        )}
        aria-label="Loading audit statistics"
      >
        {Array.from({ length: 4 }, (_, index) => (
          <LoadingCard key={index} />
        ))}
      </div>
    );
  }

  return (
    <div
      className={cn(
        'grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4',
        className,
      )}
    >
      {/* Total Events */}

      <SummaryCard
        label="Total audit events"
        value={formatNumber(statistics.totalEvents)}
        description="All recorded audit events"
      />

      {/* Today's Events */}

      <SummaryCard
        label="Events today"
        value={formatNumber(statistics.eventsToday)}
        description="Events recorded today"
      />

      {/* Category Distribution */}

      <SummaryCard
        label="Events by category"
        value={formatNumber(statistics.totalEvents)}
        description="Distribution across event categories"
      >
        <div className="mt-3 space-y-2">
          {categoryItems.map(({ category, label }) => (
            <div
              key={category}
              className="flex items-center justify-between gap-3"
            >
              <span className="truncate text-xs text-[var(--foreground-secondary)]">
                {label}
              </span>

              <span className="shrink-0 text-xs font-semibold tabular-nums text-[var(--foreground)]">
                {formatNumber(
                  statistics.eventsByCategory[category],
                )}
              </span>
            </div>
          ))}
        </div>
      </SummaryCard>

      {/* Latest Event */}

      <SummaryCard
        label="Latest event"
        value={formatLatestEventDate(statistics.latestEventAt)}
        description="Most recently recorded audit activity"
      />
    </div>
  );
}

// =============================================================================
// Default Export
// =============================================================================

export default AdminAuditLogSummaryCards;