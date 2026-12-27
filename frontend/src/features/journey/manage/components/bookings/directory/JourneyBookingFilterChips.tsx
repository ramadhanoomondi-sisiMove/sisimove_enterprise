
import type { HTMLAttributes } from 'react';

export interface JourneyBookingFilterChip {
  readonly id: string;
  readonly label: string;
}

export interface JourneyBookingFilterChipsProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  readonly filters: readonly JourneyBookingFilterChip[];
  readonly onRemove: (filterId: string) => void;
  readonly onClearAll?: () => void;
}

export function JourneyBookingFilterChips({
  filters,
  onRemove,
  onClearAll,
  className,
  ...props
}: JourneyBookingFilterChipsProps) {
  if (filters.length === 0) {
    return null;
  }

  return (
    <div
      {...props}
      className={[
        'flex flex-wrap items-center gap-2',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      aria-label="Active booking filters"
    >
      {filters.map((filter) => (
        <span
          key={filter.id}
          className={[
            'inline-flex items-center gap-2 rounded-full',
            'border border-[var(--border)]',
            'bg-[var(--muted)] px-3 py-1',
            'text-xs font-medium text-[var(--foreground)]',
          ].join(' ')}
        >
          <span>{filter.label}</span>

          <button
            type="button"
            onClick={() => onRemove(filter.id)}
            aria-label={`Remove ${filter.label} filter`}
            className={[
              'inline-flex size-4 items-center justify-center rounded-full',
              'text-[var(--muted-foreground)] transition',
              'hover:bg-[var(--background)] hover:text-[var(--foreground)]',
              'focus-visible:outline-none focus-visible:ring-2',
              'focus-visible:ring-[var(--ring)]',
            ].join(' ')}
          >
            <svg
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              className="size-3"
              aria-hidden="true"
            >
              <path d="m5 5 10 10M15 5 5 15" />
            </svg>
          </button>
        </span>
      ))}

      {onClearAll ? (
        <button
          type="button"
          onClick={onClearAll}
          className={[
            'text-xs font-medium text-[var(--muted-foreground)]',
            'underline-offset-4 transition hover:underline',
            'hover:text-[var(--foreground)]',
            'focus-visible:outline-none focus-visible:ring-2',
            'focus-visible:ring-[var(--ring)]',
          ].join(' ')}
        >
          Clear all
        </button>
      ) : null}
    </div>
  );
}

export default JourneyBookingFilterChips;
