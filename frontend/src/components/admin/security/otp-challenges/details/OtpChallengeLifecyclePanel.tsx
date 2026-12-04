
import { Card } from '@/components/ui';

import type {
  AdminOtpChallenge,
} from '@/features/admin/security/otp-challenges/models/admin-otp-challenge.model';

import {
  OtpChallengeDate,
  OtpChallengeExpiration,
} from '../shared';

export interface OtpChallengeLifecyclePanelProps {
  readonly challenge: AdminOtpChallenge;
}

export function OtpChallengeLifecyclePanel({
  challenge,
}: OtpChallengeLifecyclePanelProps) {
  return (
    <Card className="space-y-5">
      <div>
        <h2 className="text-base font-semibold text-[var(--foreground)]">
          Challenge lifecycle
        </h2>

        <p className="mt-1 text-sm text-[var(--foreground-muted)]">
          Important dates in the lifetime of this OTP challenge.
        </p>
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
            Created at
          </p>

          <OtpChallengeDate value={challenge.createdAt} />
        </div>

        <div className="border-t border-[var(--border)]" />

        <div className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
            Expires at
          </p>

          <OtpChallengeExpiration
            expiresAt={challenge.expiresAt}
            status={challenge.status}
          />
        </div>

        <div className="border-t border-[var(--border)]" />

        <div className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
            Verified at
          </p>

          {challenge.verifiedAt ? (
            <OtpChallengeDate value={challenge.verifiedAt} />
          ) : (
            <p className="text-sm text-[var(--foreground-muted)]">
              Not verified
            </p>
          )}
        </div>
      </div>
    </Card>
  );
}
