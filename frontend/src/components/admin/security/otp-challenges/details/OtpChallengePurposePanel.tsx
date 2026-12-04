
import { Card } from '@/components/ui';

import type {
  AdminOtpChallenge,
} from '@/features/admin/security/otp-challenges/models/admin-otp-challenge.model';

import { OtpChallengePurposeBadge } from '../shared';

export interface OtpChallengePurposePanelProps {
  readonly challenge: AdminOtpChallenge;
}

export function OtpChallengePurposePanel({
  challenge,
}: OtpChallengePurposePanelProps) {
  return (
    <Card className="space-y-5">
      <div>
        <h2 className="text-base font-semibold text-[var(--foreground)]">
          Challenge purpose
        </h2>

        <p className="mt-1 text-sm text-[var(--foreground-muted)]">
          The authentication or account operation this challenge supports.
        </p>
      </div>

      <div className="space-y-2">
        <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
          Purpose
        </p>

        <OtpChallengePurposeBadge
          purpose={challenge.purpose}
        />
      </div>
    </Card>
  );
}
