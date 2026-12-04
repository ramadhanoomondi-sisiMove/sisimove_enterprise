
import { Badge } from '@/components/ui';

import {
  AdminOtpChallengeStatus,
} from '@/features/admin/security/otp-challenges';

import type { AdminOtpChallenge } from '@/features/admin/security/otp-challenges';

import { formatDateTime } from '@/foundation';
import { cn } from '@/foundation/utils/cn';

export interface OtpChallengeExpirationSummaryProps {
  readonly challenges: readonly AdminOtpChallenge[];
  readonly className?: string;
}

function getNextPendingExpiration(
  challenges: readonly AdminOtpChallenge[],
): AdminOtpChallenge | undefined {
  return challenges
    .filter(
      (challenge) =>
        challenge.status === AdminOtpChallengeStatus.PENDING,
    )
    .filter((challenge) =>
      Number.isFinite(Date.parse(challenge.expiresAt)),
    )
    .sort(
      (left, right) =>
        Date.parse(left.expiresAt) - Date.parse(right.expiresAt),
    )[0];
}

export function OtpChallengeExpirationSummary({
  challenges,
  className,
}: OtpChallengeExpirationSummaryProps) {
  const pendingCount = challenges.filter(
    (challenge) =>
      challenge.status === AdminOtpChallengeStatus.PENDING,
  ).length;

  const expiredCount = challenges.filter(
    (challenge) =>
      challenge.status === AdminOtpChallengeStatus.EXPIRED,
  ).length;

  const nextPendingExpiration = getNextPendingExpiration(challenges);

  return (
    <section
      aria-labelledby="otp-challenge-expiration-summary-title"
      className={cn(
        'rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--background)] p-4 shadow-sm sm:p-5',
        className,
      )}
    >
      <div className="mb-4">
        <h3
          id="otp-challenge-expiration-summary-title"
          className="text-sm font-semibold text-[var(--foreground)]"
        >
          Expiration summary
        </h3>

        <p className="mt-1 text-xs text-[var(--foreground-muted)]">
          Pending and expired challenge overview
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-[var(--radius-md)] bg-[var(--background-muted)] p-3">
          <p className="text-xs text-[var(--foreground-muted)]">
            Pending
          </p>

          <p className="mt-1 text-2xl font-semibold tabular-nums text-amber-600 dark:text-amber-400">
            {pendingCount}
          </p>
        </div>

        <div className="rounded-[var(--radius-md)] bg-[var(--background-muted)] p-3">
          <p className="text-xs text-[var(--foreground-muted)]">
            Expired
          </p>

          <p className="mt-1 text-2xl font-semibold tabular-nums text-red-600 dark:text-red-400">
            {expiredCount}
          </p>
        </div>
      </div>

      <div className="mt-4 border-t border-[var(--border)] pt-4">
        <p className="text-xs font-medium text-[var(--foreground-muted)]">
          Next pending expiration
        </p>

        {nextPendingExpiration ? (
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
            <time
              dateTime={nextPendingExpiration.expiresAt}
              className="text-sm font-medium text-[var(--foreground)]"
            >
              {formatDateTime(nextPendingExpiration.expiresAt)}
            </time>

            <Badge variant="warning" size="sm">
              Pending
            </Badge>
          </div>
        ) : (
          <p className="mt-2 text-sm text-[var(--foreground-muted)]">
            No pending challenges
          </p>
        )}
      </div>
    </section>
  );
}
