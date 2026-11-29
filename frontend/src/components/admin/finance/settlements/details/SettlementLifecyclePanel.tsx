
import type {
  AdminSettlement,
} from '@/features/admin/finance/settlements';

import {
  SettlementDate,
  SettlementStatusBadge,
} from '../shared';

// -----------------------------------------------------------------------------
// sisiMove Admin — Settlement Lifecycle Panel
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Display the settlement's current lifecycle status.
// - Display lifecycle timestamps supplied by the backend.
//
// Architecture:
// - Presentation only.
// - Does not calculate lifecycle eligibility.
// - Does not initiate lifecycle operations.
// -----------------------------------------------------------------------------

export interface SettlementLifecyclePanelProps {
  readonly settlement: AdminSettlement;
  readonly className?: string;
}

export function SettlementLifecyclePanel({
  settlement,
  className,
}: SettlementLifecyclePanelProps) {
  const lifecycleEvents = [
    {
      label: 'Started',
      value: settlement.startedAt,
    },
    {
      label: 'Completed',
      value: settlement.completedAt,
    },
    {
      label: 'Failed',
      value: settlement.failedAt,
    },
    {
      label: 'Cancelled',
      value: settlement.cancelledAt,
    },
  ] as const;

  return (
    <section
      aria-labelledby="settlement-lifecycle-heading"
      className={[
        'space-y-4 rounded-[var(--radius-lg)]',
        'border border-[var(--border)] bg-[var(--surface)] p-5',
        className,
      ].filter(Boolean).join(' ')}
    >
      <div>
        <h2
          id="settlement-lifecycle-heading"
          className="text-base font-semibold text-foreground"
        >
          Settlement Lifecycle
        </h2>

        <p className="mt-1 text-sm text-[var(--foreground-muted)]">
          Current status and recorded lifecycle events.
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-sm text-[var(--foreground-muted)]">
          Current status
        </span>

        <SettlementStatusBadge
          status={settlement.status}
        />
      </div>

      <dl className="space-y-3 border-t border-[var(--border-subtle)] pt-4">
        {lifecycleEvents.map((event) => (
          <div
            key={event.label}
            className="flex flex-wrap items-center justify-between gap-3"
          >
            <dt className="text-sm text-[var(--foreground-muted)]">
              {event.label}
            </dt>

            <dd className="text-sm font-medium text-foreground">
              <SettlementDate
                value={event.value ?? null}
                includeTime
              />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
