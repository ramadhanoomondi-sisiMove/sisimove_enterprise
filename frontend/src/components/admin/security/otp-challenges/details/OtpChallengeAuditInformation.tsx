
import { Card } from '@/components/ui';

import type {
  AdminOtpChallenge,
} from '@/features/admin/security/otp-challenges/models/admin-otp-challenge.model';

import { OtpChallengeDate } from '../shared';

export interface OtpChallengeAuditInformationProps {
  readonly challenge: AdminOtpChallenge;
}

export function OtpChallengeAuditInformation({
  challenge,
}: OtpChallengeAuditInformationProps) {
  return (
    <Card className="space-y-5">
      <div>
        <h2 className="text-base font-semibold text-[var(--foreground)]">
          Audit information
        </h2>

        <p className="mt-1 text-sm text-[var(--foreground-muted)]">
          Record timestamps maintained by the authentication system.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
            Record created
          </p>

          <OtpChallengeDate value={challenge.createdAt} />
        </div>

        <div className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
            Last updated
          </p>

          <OtpChallengeDate value={challenge.updatedAt} />
        </div>
      </div>
    </Card>
  );
}
