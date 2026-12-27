
import type { HTMLAttributes, ReactNode } from 'react';

import type { ProviderJourneyBooking } from '../../../models/provider-journey-booking.model';

export interface JourneyBookingListProps
  extends Omit<HTMLAttributes<HTMLUListElement>, 'children'> {
  readonly bookings: readonly ProviderJourneyBooking[];
  readonly renderBooking: (booking: ProviderJourneyBooking) => ReactNode;
  readonly emptyState?: ReactNode;
}

export function JourneyBookingList({
  bookings,
  renderBooking,
  emptyState,
  className,
  ...props
}: JourneyBookingListProps) {
  if (bookings.length === 0) {
    return (
      <div
        className="flex min-h-40 items-center justify-center rounded-xl border border-dashed border-[var(--border)] p-6 text-center"
        role="status"
      >
        {emptyState ?? (
          <p className="text-sm text-[var(--muted-foreground)]">
            No bookings found.
          </p>
        )}
      </div>
    );
  }

  return (
    <ul
      {...props}
      className={[
        'flex flex-col gap-3',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {bookings.map((booking) => (
        <li key={booking.publicId} className="min-w-0">
          {renderBooking(booking)}
        </li>
      ))}
    </ul>
  );
}

export default JourneyBookingList;
