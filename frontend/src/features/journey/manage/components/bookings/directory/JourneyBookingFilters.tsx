

import { JourneyBookingStatus } from '../../../models/provider-journey-booking.enums';

export interface JourneyBookingFiltersProps {
  readonly status: string;
  readonly onStatusChange: (status: string) => void;
  readonly className?: string;
  readonly disabled?: boolean;
}

const STATUS_OPTIONS = [
  { value: '', label: 'All statuses' },
  { value: JourneyBookingStatus.PENDING, label: 'Pending' },
  { value: JourneyBookingStatus.CONFIRMED, label: 'Confirmed' },
  { value: JourneyBookingStatus.CANCELLED, label: 'Cancelled' },
  { value: JourneyBookingStatus.COMPLETED, label: 'Completed' },
  { value: JourneyBookingStatus.EXPIRED, label: 'Expired' },
] as const;

export function JourneyBookingFilters({
  status,
  onStatusChange,
  className,
  disabled = false,
}: JourneyBookingFiltersProps) {
  return (
    <div
      className={[
        'flex flex-col gap-2 sm:flex-row sm:items-center',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <label
        htmlFor="journey-booking-status-filter"
        className="text-sm font-medium text-[var(--muted-foreground)]"
      >
        Booking status
      </label>

      <select
        id="journey-booking-status-filter"
        value={status}
        onChange={(event) => onStatusChange(event.currentTarget.value)}
        disabled={disabled}
        className={[
          'h-10 min-w-40 rounded-lg border border-[var(--border)]',
          'bg-[var(--background)] px-3 text-sm',
          'text-[var(--foreground)] outline-none transition',
          'focus-visible:border-[var(--ring)]',
          'focus-visible:ring-2 focus-visible:ring-[var(--ring)]/20',
          'disabled:cursor-not-allowed disabled:opacity-50',
        ].join(' ')}
      >
        {STATUS_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export default JourneyBookingFilters;
