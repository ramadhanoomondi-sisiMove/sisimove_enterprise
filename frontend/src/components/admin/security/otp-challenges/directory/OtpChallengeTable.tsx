
import type { AdminOtpChallenge } from '@/features/admin/security/otp-challenges/models';

import { cn } from '@/foundation/utils/cn';

import { OtpChallengeTableRow } from './OtpChallengeTableRow';

export interface OtpChallengeTableProps {
  readonly challenges: readonly AdminOtpChallenge[];
  readonly className?: string;
}

export function OtpChallengeTable({
  challenges,
  className,
}: OtpChallengeTableProps) {
  if (challenges.length === 0) {
    return null;
  }

  return (
    <div
      className={cn(
        'overflow-x-auto rounded-[var(--radius-lg)] border border-[var(--border)]',
        className,
      )}
      role="region"
      aria-label="OTP challenge directory table"
      tabIndex={0}
    >
      <table className="w-full min-w-[900px] border-collapse text-left">
        <thead className="bg-[var(--background-muted)]">
          <tr className="border-b border-[var(--border)]">
            <th
              scope="col"
              className="px-4 py-3 text-xs font-semibold text-[var(--foreground-secondary)]"
            >
              Challenge
            </th>

            <th
              scope="col"
              className="px-4 py-3 text-xs font-semibold text-[var(--foreground-secondary)]"
            >
              Identity reference
            </th>

            <th
              scope="col"
              className="px-4 py-3 text-xs font-semibold text-[var(--foreground-secondary)]"
            >
              Purpose
            </th>

            <th
              scope="col"
              className="px-4 py-3 text-xs font-semibold text-[var(--foreground-secondary)]"
            >
              Status
            </th>

            <th
              scope="col"
              className="px-4 py-3 text-xs font-semibold text-[var(--foreground-secondary)]"
            >
              Attempts
            </th>

            <th
              scope="col"
              className="px-4 py-3 text-xs font-semibold text-[var(--foreground-secondary)]"
            >
              Expires
            </th>

            <th
              scope="col"
              className="px-4 py-3 text-xs font-semibold text-[var(--foreground-secondary)]"
            >
              Created
            </th>

            <th
              scope="col"
              className="px-4 py-3 text-right text-xs font-semibold text-[var(--foreground-secondary)]"
            >
              Details
            </th>
          </tr>
        </thead>

        <tbody className="divide-y divide-[var(--border)]">
          {challenges.map((challenge) => (
            <OtpChallengeTableRow
              key={challenge.publicId}
              challenge={challenge}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
