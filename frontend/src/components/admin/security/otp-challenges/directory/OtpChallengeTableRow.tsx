
import type { AdminOtpChallenge } from '@/features/admin/security/otp-challenges/models';

import {
  OtpChallengeAttempts,
  OtpChallengeDate,
  OtpChallengeDetailLink,
  OtpChallengeExpiration,
  OtpChallengeIdentityReference,
  OtpChallengePurposeBadge,
  OtpChallengePublicId,
  OtpChallengeStatusBadge,
} from '../shared';

export interface OtpChallengeTableRowProps {
  readonly challenge: AdminOtpChallenge;
}

export function OtpChallengeTableRow({
  challenge,
}: OtpChallengeTableRowProps) {
  return (
    <tr className="transition-colors hover:bg-[var(--background-muted)]/60">
      <td className="px-4 py-3">
        <OtpChallengePublicId publicId={challenge.publicId} />
      </td>

      <td className="px-4 py-3">
        <OtpChallengeIdentityReference
          identityPublicId={challenge.identityPublicId}
        />
      </td>

      <td className="px-4 py-3">
        <OtpChallengePurposeBadge purpose={challenge.purpose} />
      </td>

      <td className="px-4 py-3">
        <OtpChallengeStatusBadge status={challenge.status} />
      </td>

      <td className="px-4 py-3">
        <OtpChallengeAttempts
          attempts={challenge.attempts}
          maxAttempts={challenge.maxAttempts}
          attemptsRemaining={challenge.attemptsRemaining}
        />
      </td>

      <td className="px-4 py-3">
        <OtpChallengeExpiration
          expiresAt={challenge.expiresAt}
          status={challenge.status}
        />
      </td>

      <td className="px-4 py-3">
        <OtpChallengeDate value={challenge.createdAt} />
      </td>

      <td className="px-4 py-3 text-right">
        <OtpChallengeDetailLink publicId={challenge.publicId} />
      </td>
    </tr>
  );
}
