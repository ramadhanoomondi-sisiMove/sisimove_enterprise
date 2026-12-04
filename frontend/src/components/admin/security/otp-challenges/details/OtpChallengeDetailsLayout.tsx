
import type {
  AdminOtpChallenge,
} from '@/features/admin/security/otp-challenges/models/admin-otp-challenge.model';

import { OtpChallengeIdentityPanel } from './OtpChallengeIdentityPanel';
import { OtpChallengePurposePanel } from './OtpChallengePurposePanel';
import { OtpChallengeStatusPanel } from './OtpChallengeStatusPanel';
import { OtpChallengeAttemptsPanel } from './OtpChallengeAttemptsPanel';
import { OtpChallengeLifecyclePanel } from './OtpChallengeLifecyclePanel';
import { OtpChallengeAuditInformation } from './OtpChallengeAuditInformation';

export interface OtpChallengeDetailsLayoutProps {
  readonly challenge: AdminOtpChallenge;
}

export function OtpChallengeDetailsLayout({
  challenge,
}: OtpChallengeDetailsLayoutProps) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <OtpChallengeIdentityPanel challenge={challenge} />

        <OtpChallengePurposePanel challenge={challenge} />

        <OtpChallengeStatusPanel challenge={challenge} />

        <OtpChallengeAttemptsPanel challenge={challenge} />

        <OtpChallengeLifecyclePanel challenge={challenge} />
      </div>

      <OtpChallengeAuditInformation challenge={challenge} />
    </div>
  );
}
