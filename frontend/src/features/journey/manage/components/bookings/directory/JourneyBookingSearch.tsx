
import type { InputHTMLAttributes } from 'react';

export interface JourneyBookingSearchProps
  extends Omit<
    InputHTMLAttributes<HTMLInputElement>,
    'type' | 'value' | 'onChange'
  > {
  readonly value: string;
  readonly onChange: (value: string) => void;
}

export function JourneyBookingSearch({
  value,
  onChange,
  className,
  placeholder = 'Search bookings...',
  ...props
}: JourneyBookingSearchProps) {
  return (
    <div className="relative w-full">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-[var(--muted-foreground)]"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-4"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-4-4" />
        </svg>
      </span>

      <input
        {...props}
        type="search"
        value={value}
        onChange={(event) => onChange(event.currentTarget.value)}
        placeholder={placeholder}
        className={[
          'h-10 w-full rounded-lg border border-[var(--border)]',
          'bg-[var(--background)] pl-9 pr-3',
          'text-sm text-[var(--foreground)]',
          'placeholder:text-[var(--muted-foreground)]',
          'outline-none transition',
          'focus-visible:border-[var(--ring)]',
          'focus-visible:ring-2 focus-visible:ring-[var(--ring)]/20',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
      />
    </div>
  );
}

export default JourneyBookingSearch;
