
import type { HTMLAttributes, ReactNode } from 'react';

export interface JourneyBookingDirectoryHeaderProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  readonly title?: string;
  readonly description?: string;
  readonly actions?: ReactNode;
}

export function JourneyBookingDirectoryHeader({
  title = 'Bookings',
  description = 'Manage passenger bookings for your journeys.',
  actions,
  className,
  ...props
}: JourneyBookingDirectoryHeaderProps) {
  return (
    <div
      {...props}
      className={[
        'flex flex-col gap-4',
        'sm:flex-row sm:items-center sm:justify-between',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="min-w-0">
        <h1 className="text-xl font-semibold tracking-tight text-[var(--foreground)] sm:text-2xl">
          {title}
        </h1>

        {description ? (
          <p className="mt-1 text-sm text-[var(--muted-foreground)]">
            {description}
          </p>
        ) : null}
      </div>

      {actions ? (
        <div className="flex shrink-0 items-center gap-2">
          {actions}
        </div>
      ) : null}
    </div>
  );
}

export default JourneyBookingDirectoryHeader;
