
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Audit Statistics Overview
 * -----------------------------------------------------------------------------
 *
 * Displays the distribution of recorded audit events.
 *
 * Responsibilities:
 * - Display event totals by category.
 * - Display event totals by source.
 * - Present category and source distributions separately.
 * - Support a loading presentation.
 *
 * Design principles:
 * - Presentational component.
 * - No API requests.
 * - No internal state.
 * - No locally calculated or inferred statistics.
 * - Uses the existing AdminAuditStatistics model.
 *
 * -------------------------------------------------------------------------- */

import { cn } from '@/foundation/utils/cn';

import type {
  AdminAuditStatistics,
} from '../../models';

import {
  AdminAuditEventCategory,
  AdminAuditEventSource,
} from '../../models/enums';

// =============================================================================
// Component Props
// =============================================================================

export interface AdminAuditStatisticsOverviewProps {
  /**
   * Statistics returned by the Audit Log statistics endpoint.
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
// Display Configuration
// =============================================================================

const categoryItems = [
  {
    value: AdminAuditEventCategory.DOMAIN,
    label: 'Domain events',
  },
  {
    value: AdminAuditEventCategory.INTEGRATION,
    label: 'Integration events',
  },
  {
    value: AdminAuditEventCategory.SECURITY,
    label: 'Security events',
  },
  {
    value: AdminAuditEventCategory.PLATFORM_OWNERSHIP,
    label: 'Platform ownership events',
  },
] as const;

const sourceItems = [
  {
    value: AdminAuditEventSource.STORED_EVENT,
    label: 'Stored events',
  },
  {
    value: AdminAuditEventSource.PLATFORM_OWNERSHIP,
    label: 'Platform ownership records',
  },
] as const;

const numberFormatter = new Intl.NumberFormat('en-KE');

// =============================================================================
// Distribution Section
// =============================================================================

interface DistributionItem {
  label: string;
  value: number;
}

interface DistributionSectionProps {
  title: string;
  description: string;
  items: readonly DistributionItem[];
}

function DistributionSection({
  title,
  description,
  items,
}: DistributionSectionProps) {
  return (
    <section
      className={cn(
        'rounded-xl border border-[var(--border)]',
        'bg-[var(--surface)] p-5',
      )}
    >
      <div>
        <h3 className="text-sm font-semibold text-[var(--foreground)]">
          {title}
        </h3>

        <p className="mt-1 text-xs text-[var(--foreground-secondary)]">
          {description}
        </p>
      </div>

      <dl className="mt-5 divide-y divide-[var(--border-subtle)]">
        {items.map((item) => (
          <div
            key={item.label}
            className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0"
          >
            <dt className="text-sm text-[var(--foreground-secondary)]">
              {item.label}
            </dt>

            <dd className="shrink-0 text-sm font-semibold tabular-nums text-[var(--foreground)]">
              {numberFormatter.format(item.value)}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

// =============================================================================
// Loading State
// =============================================================================

function LoadingSection() {
  return (
    <div
      className={cn(
        'min-h-64 animate-pulse rounded-xl border',
        'border-[var(--border)] bg-[var(--surface)] p-5',
      )}
      aria-hidden="true"
    >
      <div className="h-4 w-36 rounded bg-[var(--background-muted)]" />

      <div className="mt-3 h-3 w-52 rounded bg-[var(--background-muted)]" />

      <div className="mt-8 space-y-6">
        {Array.from({ length: 4 }, (_, index) => (
          <div key={index}>
            <div className="h-3 w-full rounded bg-[var(--background-muted)]" />
            <div className="mt-2 h-3 w-20 rounded bg-[var(--background-muted)]" />
          </div>
        ))}
      </div>
    </div>
  );
}

// =============================================================================
// Component
// =============================================================================

export function AdminAuditStatisticsOverview({
  statistics,
  isLoading = false,
  className,
}: AdminAuditStatisticsOverviewProps) {
  if (isLoading) {
    return (
      <div
        className={cn(
          'grid grid-cols-1 gap-5 lg:grid-cols-2',
          className,
        )}
        aria-label="Loading audit statistics"
        aria-busy="true"
      >
        <LoadingSection />
        <LoadingSection />
      </div>
    );
  }

  const categoryDistribution: DistributionItem[] =
    categoryItems.map(({ value, label }) => ({
      label,
      value: statistics.eventsByCategory[value],
    }));

  const sourceDistribution: DistributionItem[] =
    sourceItems.map(({ value, label }) => ({
      label,
      value: statistics.eventsBySource[value],
    }));

  return (
    <div
      className={cn(
        'grid grid-cols-1 gap-5 lg:grid-cols-2',
        className,
      )}
    >
      <DistributionSection
        title="Events by category"
        description="Recorded event counts across the available categories."
        items={categoryDistribution}
      />

      <DistributionSection
        title="Events by source"
        description="Recorded event counts by audit event source."
        items={sourceDistribution}
      />
    </div>
  );
}

// =============================================================================
// Default Export
// =============================================================================

export default AdminAuditStatisticsOverview;
