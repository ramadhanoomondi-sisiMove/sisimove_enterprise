
import {
  AdminOtpChallengeStatus,
} from '@/features/admin/security/otp-challenges';

import type { AdminOtpChallenge } from '@/features/admin/security/otp-challenges';

import { OtpChallengeMetricCard } from './OtpChallengeMetricCard';

export interface OtpChallengeMetricGridProps {
  readonly challenges: readonly AdminOtpChallenge[];
}

export function OtpChallengeMetricGrid({
  challenges,
}: OtpChallengeMetricGridProps) {
  const total = challenges.length;

  const pending = challenges.filter(
    (challenge) =>
      challenge.status === AdminOtpChallengeStatus.PENDING,
  ).length;

  const verified = challenges.filter(
    (challenge) =>
      challenge.status === AdminOtpChallengeStatus.VERIFIED,
  ).length;

  const expired = challenges.filter(
    (challenge) =>
      challenge.status === AdminOtpChallengeStatus.EXPIRED,
  ).length;

  const cancelled = challenges.filter(
    (challenge) =>
      challenge.status === AdminOtpChallengeStatus.CANCELLED,
  ).length;

  const failed = challenges.filter(
    (challenge) =>
      challenge.status === AdminOtpChallengeStatus.FAILED,
  ).length;

  const otherOutcomes = expired + cancelled + failed;

  const metrics = [
    {
      id: 'total',
      label: 'Total challenges',
      value: total,
      description: 'Active challenges returned by the API',
      tone: 'default' as const,
    },
    {
      id: 'pending',
      label: 'Pending',
      value: pending,
      description: 'Awaiting successful verification',
      tone: 'warning' as const,
    },
    {
      id: 'verified',
      label: 'Verified',
      value: verified,
      description: 'Successfully verified challenges',
      tone: 'success' as const,
    },
    {
      id: 'other-outcomes',
      label: 'Other outcomes',
      value: otherOutcomes,
      description: `${expired} expired · ${cancelled} cancelled · ${failed} failed`,
      tone: otherOutcomes > 0 ? 'danger' as const : 'default' as const,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {metrics.map((metric) => (
        <OtpChallengeMetricCard
          key={metric.id}
          label={metric.label}
          value={metric.value}
          description={metric.description}
          tone={metric.tone}
        />
      ))}
    </div>
  );
}
