
import { Card } from '@/components/ui';

import type {
  AdminOtpChallenge,
} from '@/features/admin/security/otp-challenges/models/admin-otp-challenge.model';

import {
  OtpChallengeIdentityReference,
  OtpChallengePublicId,
} from '../shared';

export interface OtpChallengeIdentityPanelProps {
  readonly challenge: AdminOtpChallenge;
}

export function OtpChallengeIdentityPanel({
  challenge,
}: OtpChallengeIdentityPanelProps) {
  return (
    <Card className="space-y-5">
      <div>
        <h2 className="text-base font-semibold text-[var(--foreground)]">
          Identity information
        </h2>

        <p className="mt-1 text-sm text-[var(--foreground-muted)]">
          Public references associated with this OTP challenge.
        </p>
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
            Challenge public ID
          </p>

          <OtpChallengePublicId
            publicId={challenge.publicId}
          />
        </div>

        <div className="border-t border-[var(--border)]" />

        <div className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
            Identity public ID
          </p>

          <OtpChallengeIdentityReference
            identityPublicId={challenge.identityPublicId}
          />
        </div>
      </div>
    </Card>
  );
}
