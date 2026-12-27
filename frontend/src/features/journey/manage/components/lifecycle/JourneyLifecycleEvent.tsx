
'use client';

/**
 * -----------------------------------------------------------------------------
 * Path:
 * src/features/provider/journey-management/components/lifecycle/JourneyLifecycleEvent.tsx
 *
 * sisiMove — Journey Lifecycle Event
 *
 * Responsibilities:
 * - render one lifecycle milestone;
 * - display its status, title and timestamp;
 * - support timeline connector presentation.
 *
 * Architectural rules:
 * - use the existing JourneyStatus enum;
 * - receive milestone data through props;
 * - do not infer lifecycle events;
 * - do not determine operation permissions.
 * -----------------------------------------------------------------------------
 */

import type {
  JourneyStatus,
} from '../../models/journey-management.enums';

// =============================================================================
// Props
// =============================================================================

export interface JourneyLifecycleEventProps {
  readonly status: JourneyStatus;
  readonly title: string;
  readonly occurredAt: Date | null;
  readonly description?: string | null;
  readonly isLast?: boolean;
}

// =============================================================================
// Date Presentation
// =============================================================================

function formatOccurrenceDate(
  occurredAt: Date | null,
): string {
  if (!occurredAt) {
    return 'Date unavailable';
  }

  const date = new Date(occurredAt);

  if (Number.isNaN(date.getTime())) {
    return 'Date unavailable';
  }

  return new Intl.DateTimeFormat('en-KE', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(date);
}

// =============================================================================
// Component
// =============================================================================

export function JourneyLifecycleEvent({
  status,
  title,
  occurredAt,
  description,
  isLast = false,
}: JourneyLifecycleEventProps) {
  return (
    <li className="relative flex gap-3">
      <div className="flex w-4 shrink-0 flex-col items-center">
        <span
          className="mt-1.5 h-2.5 w-2.5 rounded-full border-2 border-[var(--border)] bg-[var(--background)]"
          aria-hidden="true"
        />

        {!isLast && (
          <span
            className="mt-1 w-px flex-1 bg-[var(--border)]"
            aria-hidden="true"
          />
        )}
      </div>

      <div
        className={`min-w-0 flex-1 ${
          isLast ? 'pb-0' : 'pb-5'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
          <h3 className="text-sm font-medium text-[var(--foreground)]">
            {title}
          </h3>

          <time className="text-xs text-[var(--foreground-muted)]">
            {formatOccurrenceDate(occurredAt)}
          </time>
        </div>

        <p className="mt-1 text-xs font-medium text-[var(--foreground-secondary)]">
          {status}
        </p>

        {description && (
          <p className="mt-1 text-sm leading-5 text-[var(--foreground-muted)]">
            {description}
          </p>
        )}
      </div>
    </li>
  );
}
