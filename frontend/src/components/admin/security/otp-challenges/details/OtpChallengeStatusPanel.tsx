
import { Card } from '@/components/ui';

import type {
  AdminOtpChallenge,
} from '@/features/admin/security/otp-challenges/models/admin-otp-challenge.model';

import { OtpChallengeStatusBadge } from '../shared';

export interface OtpChallengeStatusPanelProps {
  readonly challenge: AdminOtpChallenge;
}

export function OtpChallengeStatusPanel({
  challenge,
}: OtpChallengeStatusPanelProps) {
  return (
    <Card className="space-y-5">
      <div>
        <h2 className="text-base font-semibold text-[var(--foreground)]">
          Challenge status
        </h2>

        <p className="mt-1 text-sm text-[var(--foreground-muted)]">
          The current processing state of this OTP challenge.
        </p>
      </div>

      <div className="space-y-2">
        <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
          Current status
        </p>

        <OtpChallengeStatusBadge
          status={challenge.status}
        />
      </div>
    </Card>
  );
}
