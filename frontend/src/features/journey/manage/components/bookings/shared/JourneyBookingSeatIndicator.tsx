
import type { HTMLAttributes } from 'react';

export interface JourneyBookingSeatIndicatorProps
  extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  readonly seats: number;
}

export function JourneyBookingSeatIndicator({
  seats,
  className,
  ...props
}: JourneyBookingSeatIndicatorProps) {
  const safeSeats =
    Number.isFinite(seats) && seats >= 0
      ? Math.floor(seats)
      : 0;

  const label = safeSeats === 1 ? 'seat' : 'seats';

  return (
    <span
      {...props}
      className={[
        'inline-flex items-center gap-1.5',
        'text-sm font-medium text-[var(--muted-foreground)]',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      aria-label={`${safeSeats} ${label}`}
    >
      <span
        aria-hidden="true"
        className="inline-flex size-5 items-center justify-center rounded-md bg-[var(--muted)] text-xs font-semibold text-[var(--foreground)]"
      >
        {safeSeats}
      </span>

      <span>{label}</span>
    </span>
  );
}

export default JourneyBookingSeatIndicator;
