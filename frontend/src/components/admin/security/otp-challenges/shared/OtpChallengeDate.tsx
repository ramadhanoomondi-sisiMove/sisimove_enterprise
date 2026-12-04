import { formatDateTime } from '@/foundation';

export interface OtpChallengeDateProps {
  readonly value?: string | null;
  readonly className?: string;
}

export function OtpChallengeDate({
  value,
  className,
}: OtpChallengeDateProps) {
  if (!value) {
    return (
      <span className={className ?? 'text-sm text-[var(--foreground-muted)]'}>
        —
      </span>
    );
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return (
      <span className={className ?? 'text-sm text-[var(--foreground-muted)]'}>
        Invalid date
      </span>
    );
  }

  return (
    <time
      dateTime={date.toISOString()}
      className={className ?? 'text-sm text-[var(--foreground-secondary)]'}
    >
      {formatDateTime(date)}
    </time>
  );
}