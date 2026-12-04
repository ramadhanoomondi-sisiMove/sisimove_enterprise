
'use client';

import { Input } from '@/components/ui';

import { cn } from '@/foundation/utils/cn';

export interface OtpChallengeSearchProps {
  readonly value: string;
  readonly onChange: (value: string) => void;
  readonly disabled?: boolean;
  readonly className?: string;
}

export function OtpChallengeSearch({
  value,
  onChange,
  disabled = false,
  className,
}: OtpChallengeSearchProps) {
  return (
    <div className={cn('w-full', className)}>
      <label
        htmlFor="otp-challenge-search"
        className="mb-2 block text-sm font-medium text-[var(--foreground)]"
      >
        Search challenges
      </label>

      <div className="relative">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--foreground-muted)]"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m16 16 4 4" strokeLinecap="round" />
        </svg>

        <Input
          id="otp-challenge-search"
          name="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Search by challenge ID or identity reference..."
          disabled={disabled}
          className="pl-10"
        />
      </div>

      <p className="mt-1.5 text-xs text-[var(--foreground-muted)]">
        Search using the public challenge ID or identity reference.
      </p>
    </div>
  );
}
