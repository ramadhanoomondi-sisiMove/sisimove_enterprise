
/**
 * -----------------------------------------------------------------------------
 * sisiMove — Journey Capacity Indicator
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 * - Display Journey passenger capacity usage.
 * - Show used capacity against total capacity.
 * - Provide a visual representation of capacity utilization.
 * - Handle unavailable and invalid capacity values safely.
 * - Expose progress information accessibly.
 *
 * Architecture:
 * - Presentation only.
 * - Does not depend on Journey model structures.
 * - Does not calculate booking or seat availability.
 * - Does not introduce external dependencies.
 *
 * -----------------------------------------------------------------------------
 */

import type {
  HTMLAttributes,
} from 'react';

// =============================================================================
// Types
// =============================================================================

export interface JourneyCapacityIndicatorProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /**
   * Maximum Journey capacity.
   */
  readonly capacity: number | null | undefined;

  /**
   * Number of seats currently occupied or booked.
   */
  readonly used: number | null | undefined;

  /**
   * Optional label displayed above the indicator.
   */
  readonly label?: string;

  /**
   * Whether to display the used and total capacity.
   */
  readonly showCount?: boolean;
}

// =============================================================================
// Helpers
// =============================================================================

function isValidNumber(
  value: number | null | undefined,
): value is number {
  return (
    typeof value === 'number' &&
    Number.isFinite(value)
  );
}

function composeClassName(
  ...classes: Array<string | undefined>
): string {
  return classes
    .filter(Boolean)
    .join(' ');
}

// =============================================================================
// Component
// =============================================================================

export function JourneyCapacityIndicator({
  capacity,
  used,
  label = 'Journey capacity',
  showCount = true,
  className,
  ...props
}: JourneyCapacityIndicatorProps) {
  const hasValidCapacity =
    isValidNumber(capacity) &&
    capacity > 0;

  const hasValidUsage = isValidNumber(used);

  const safeUsed = hasValidUsage
    ? Math.max(0, used)
    : null;

  const percentage = (
    hasValidCapacity &&
    safeUsed !== null
  )
    ? Math.min(
        100,
        Math.max(
          0,
          (safeUsed / capacity) * 100,
        ),
      )
    : null;

  const isFull =
    percentage !== null &&
    percentage >= 100;

  const progressWidth = percentage !== null
    ? `${percentage}%`
    : '0%';

  return (
    <div
      {...props}
      className={composeClassName(
        'w-full space-y-2',
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm font-medium text-[var(--foreground-secondary)]">
          {label}
        </span>

        {showCount && (
          <span className="text-sm tabular-nums text-[var(--foreground)]">
            {safeUsed !== null && hasValidCapacity
              ? `${safeUsed} / ${capacity}`
              : '—'}
          </span>
        )}
      </div>

      <div
        className="h-2 w-full overflow-hidden rounded-full bg-[var(--background-muted)]"
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={hasValidCapacity ? capacity : undefined}
        aria-valuenow={
          safeUsed !== null && hasValidCapacity
            ? Math.min(safeUsed, capacity)
            : undefined
        }
        aria-valuetext={
          percentage !== null
            ? `${Math.round(percentage)}% capacity used`
            : 'Capacity unavailable'
        }
      >
        <div
          className={composeClassName(
            'h-full rounded-full transition-[width] duration-300',
            isFull
              ? 'bg-[var(--warning)]'
              : 'bg-[var(--brand)]',
          )}
          style={{
            width: progressWidth,
          }}
        />
      </div>

      <div className="flex items-center justify-between gap-3">
        <span className="text-xs text-[var(--foreground-muted)]">
          {percentage !== null
            ? `${Math.round(percentage)}% occupied`
            : 'Capacity unavailable'}
        </span>

        {hasValidCapacity && safeUsed !== null && (
          <span className="text-xs text-[var(--foreground-muted)]">
            {safeUsed >= capacity
              ? 'No seats remaining'
              : `${capacity - safeUsed} seats remaining`}
          </span>
        )}
      </div>
    </div>
  );
}
