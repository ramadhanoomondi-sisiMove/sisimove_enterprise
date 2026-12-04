
import { Badge } from '@/components/ui';

import {
  AdminOtpChallengePurpose,
} from '@/features/admin/security/otp-challenges';

import type { AdminOtpChallenge } from '@/features/admin/security/otp-challenges';

import { cn } from '@/foundation/utils/cn';

export interface OtpChallengePurposeDistributionProps {
  readonly challenges: readonly AdminOtpChallenge[];
  readonly className?: string;
}

const PURPOSE_PRESENTATION: Record<
  AdminOtpChallengePurpose,
  {
    label: string;
    description: string;
  }
> = {
  [AdminOtpChallengePurpose.EMAIL_VERIFICATION]: {
    label: 'Email verification',
    description: 'Confirming an email address',
  },
  [AdminOtpChallengePurpose.PHONE_VERIFICATION]: {
    label: 'Phone verification',
    description: 'Confirming a phone number',
  },
  [AdminOtpChallengePurpose.PASSWORD_RESET]: {
    label: 'Password reset',
    description: 'Verifying a password reset request',
  },
  [AdminOtpChallengePurpose.ACCOUNT_RECOVERY]: {
    label: 'Account recovery',
    description: 'Verifying an account recovery request',
  },
};

const PURPOSES = Object.values(AdminOtpChallengePurpose);

export function OtpChallengePurposeDistribution({
  challenges,
  className,
}: OtpChallengePurposeDistributionProps) {
  const total = challenges.length;

  const counts = challenges.reduce<Record<AdminOtpChallengePurpose, number>>(
    (result, challenge) => {
      result[challenge.purpose] += 1;
      return result;
    },
    {
      [AdminOtpChallengePurpose.EMAIL_VERIFICATION]: 0,
      [AdminOtpChallengePurpose.PHONE_VERIFICATION]: 0,
      [AdminOtpChallengePurpose.PASSWORD_RESET]: 0,
      [AdminOtpChallengePurpose.ACCOUNT_RECOVERY]: 0,
    },
  );

  return (
    <section
      aria-labelledby="otp-challenge-purpose-distribution-title"
      className={cn(
        'rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--background)] p-4 shadow-sm sm:p-5',
        className,
      )}
    >
      <div className="mb-5 flex items-start justify-between gap-3">
        <div>
          <h3
            id="otp-challenge-purpose-distribution-title"
            className="text-sm font-semibold text-[var(--foreground)]"
          >
            Purpose distribution
          </h3>

          <p className="mt-1 text-xs text-[var(--foreground-muted)]">
            Why verification challenges were created
          </p>
        </div>

        <span className="text-sm font-semibold tabular-nums text-[var(--foreground)]">
          {total}
        </span>
      </div>

      <div className="divide-y divide-[var(--border)]">
        {PURPOSES.map((purpose) => {
          const presentation = PURPOSE_PRESENTATION[purpose];
          const count = counts[purpose];
          const percentage =
            total > 0 ? Math.round((count / total) * 100) : 0;

          return (
            <div
              key={purpose}
              className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
            >
              <div className="min-w-0">
                <p className="text-sm font-medium text-[var(--foreground)]">
                  {presentation.label}
                </p>

                <p className="mt-0.5 text-xs text-[var(--foreground-muted)]">
                  {presentation.description}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <Badge variant="outline" size="sm">
                  {count}
                </Badge>

                <span className="w-10 text-right text-xs tabular-nums text-[var(--foreground-muted)]">
                  {percentage}%
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
