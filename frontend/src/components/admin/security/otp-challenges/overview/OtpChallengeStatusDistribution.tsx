
import { Badge } from '@/components/ui';

import {
  AdminOtpChallengeStatus,
} from '@/features/admin/security/otp-challenges';

import type { AdminOtpChallenge } from '@/features/admin/security/otp-challenges';

import { cn } from '@/foundation/utils/cn';

export interface OtpChallengeStatusDistributionProps {
  readonly challenges: readonly AdminOtpChallenge[];
  readonly className?: string;
}

const STATUS_PRESENTATION: Record<
  AdminOtpChallengeStatus,
  {
    label: string;
    badgeVariant: 'default' | 'success' | 'warning' | 'danger';
    barClassName: string;
  }
> = {
  [AdminOtpChallengeStatus.PENDING]: {
    label: 'Pending',
    badgeVariant: 'warning',
    barClassName: 'bg-amber-500',
  },
  [AdminOtpChallengeStatus.VERIFIED]: {
    label: 'Verified',
    badgeVariant: 'success',
    barClassName: 'bg-emerald-500',
  },
  [AdminOtpChallengeStatus.EXPIRED]: {
    label: 'Expired',
    badgeVariant: 'danger',
    barClassName: 'bg-red-500',
  },
  [AdminOtpChallengeStatus.CANCELLED]: {
    label: 'Cancelled',
    badgeVariant: 'default',
    barClassName: 'bg-[var(--foreground-muted)]',
  },
  [AdminOtpChallengeStatus.FAILED]: {
    label: 'Failed',
    badgeVariant: 'danger',
    barClassName: 'bg-red-700',
  },
};

const STATUSES = Object.values(AdminOtpChallengeStatus);

export function OtpChallengeStatusDistribution({
  challenges,
  className,
}: OtpChallengeStatusDistributionProps) {
  const total = challenges.length;

  const counts = challenges.reduce<Record<AdminOtpChallengeStatus, number>>(
    (result, challenge) => {
      result[challenge.status] += 1;
      return result;
    },
    {
      [AdminOtpChallengeStatus.PENDING]: 0,
      [AdminOtpChallengeStatus.VERIFIED]: 0,
      [AdminOtpChallengeStatus.EXPIRED]: 0,
      [AdminOtpChallengeStatus.CANCELLED]: 0,
      [AdminOtpChallengeStatus.FAILED]: 0,
    },
  );

  return (
    <section
      aria-labelledby="otp-challenge-status-distribution-title"
      className={cn(
        'rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--background)] p-4 shadow-sm sm:p-5',
        className,
      )}
    >
      <div className="mb-5 flex items-start justify-between gap-3">
        <div>
          <h3
            id="otp-challenge-status-distribution-title"
            className="text-sm font-semibold text-[var(--foreground)]"
          >
            Status distribution
          </h3>

          <p className="mt-1 text-xs text-[var(--foreground-muted)]">
            Challenges grouped by their current status
          </p>
        </div>

        <span className="text-sm font-semibold tabular-nums text-[var(--foreground)]">
          {total}
        </span>
      </div>

      <div className="space-y-4">
        {STATUSES.map((status) => {
          const presentation = STATUS_PRESENTATION[status];
          const count = counts[status];
          const percentage =
            total > 0 ? Math.round((count / total) * 100) : 0;

          return (
            <div key={status}>
              <div className="mb-2 flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2">
                  <span className="truncate text-sm text-[var(--foreground)]">
                    {presentation.label}
                  </span>

                  <Badge variant={presentation.badgeVariant} size="sm">
                    {count}
                  </Badge>
                </div>

                <span className="shrink-0 text-xs tabular-nums text-[var(--foreground-muted)]">
                  {percentage}%
                </span>
              </div>

              <div
                className="h-2 overflow-hidden rounded-full bg-[var(--background-muted)]"
                role="progressbar"
                aria-label={`${presentation.label} challenges`}
                aria-valuemin={0}
                aria-valuemax={total}
                aria-valuenow={count}
                aria-valuetext={`${count} of ${total} challenges (${percentage}%)`}
              >
                <div
                  className={cn(
                    'h-full rounded-full transition-[width]',
                    presentation.barClassName,
                  )}
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
