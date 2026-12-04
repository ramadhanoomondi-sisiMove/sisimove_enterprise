
import { Card } from '@/components/ui';

import type {
  AdminOtpChallenge,
} from '@/features/admin/security/otp-challenges/models/admin-otp-challenge.model';

import { OtpChallengeAttempts } from '../shared';

export interface OtpChallengeAttemptsPanelProps {
  readonly challenge: AdminOtpChallenge;
}

export function OtpChallengeAttemptsPanel({
  challenge,
}: OtpChallengeAttemptsPanelProps) {
  return (
    <Card className="space-y-5">
      <div>
        <h2 className="text-base font-semibold text-[var(--foreground)]">
          Verification attempts
        </h2>

        <p className="mt-1 text-sm text-[var(--foreground-muted)]">
          Usage of the permitted verification attempts for this challenge.
        </p>
      </div>

      <div className="space-y-2">
        <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
          Attempts used
        </p>

        <OtpChallengeAttempts
          attempts={challenge.attempts}
          maxAttempts={challenge.maxAttempts}
          attemptsRemaining={challenge.attemptsRemaining}
        />
      </div>

      <div className="border-t border-[var(--border)]" />

      <div className="grid grid-cols-2 gap-4">
        <div>
          <p className="text-xs text-[var(--foreground-muted)]">
            Maximum attempts
          </p>

          <p className="mt-1 text-lg font-semibold tabular-nums text-[var(--foreground)]">
            {challenge.maxAttempts}
          </p>
        </div>

        <div>
          <p className="text-xs text-[var(--foreground-muted)]">
            Remaining attempts
          </p>

          <p className="mt-1 text-lg font-semibold tabular-nums text-[var(--foreground)]">
            {challenge.attemptsRemaining}
          </p>
        </div>
      </div>
    </Card>
  );
}
