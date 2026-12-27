
import type { HTMLAttributes } from 'react';

import type {
  ProviderJourneyBookingDetail,
} from '../../../models/provider-journey-booking-detail.model';

export interface JourneyBookingIdentityPanelProps
  extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  readonly booking: ProviderJourneyBookingDetail;
}

function formatDate(value: Date): string {
  if (Number.isNaN(value.getTime())) {
    return 'Unavailable';
  }

  return new Intl.DateTimeFormat('en-KE', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(value);
}

function IdentityField({
  label,
  value,
}: {
  readonly label: string;
  readonly value: string;
}) {
  return (
    <div className="min-w-0 space-y-1">
      <dt className="text-xs font-medium text-[var(--muted-foreground)]">
        {label}
      </dt>

      <dd className="break-all text-sm font-medium text-[var(--foreground)]">
        {value}
      </dd>
    </div>
  );
}

export function JourneyBookingIdentityPanel({
  booking,
  className,
  ...props
}: JourneyBookingIdentityPanelProps) {
  return (
    <section
      {...props}
      aria-labelledby="journey-booking-identity-heading"
      className={[
        'rounded-xl border border-[var(--border)]',
        'bg-[var(--card)] p-4 sm:p-5',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <header className="mb-4">
        <h2
          id="journey-booking-identity-heading"
          className="text-base font-semibold text-[var(--foreground)]"
        >
          Booking identity
        </h2>

        <p className="mt-1 text-sm text-[var(--muted-foreground)]">
          Reference information and record history.
        </p>
      </header>

      <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <IdentityField
          label="Booking reference"
          value={booking.publicId}
        />

        <IdentityField
          label="Journey reference"
          value={booking.journeyPublicId}
        />

        <IdentityField
          label="Passenger reference"
          value={booking.passengerPublicId}
        />

        <IdentityField
          label="Record version"
          value={String(booking.version)}
        />

        <IdentityField
          label="Created"
          value={formatDate(booking.createdAt)}
        />

        <IdentityField
          label="Last updated"
          value={formatDate(booking.updatedAt)}
        />
      </dl>
    </section>
  );
}

export default JourneyBookingIdentityPanel;
