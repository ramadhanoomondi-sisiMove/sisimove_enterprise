import { Badge } from '@/components/ui';
import { AdminOtpChallengeStatus } from '@/features/admin/security/otp-challenges';

import type { BadgeSize, BadgeVariant } from '@/components/ui';

export interface OtpChallengeStatusBadgeProps {
  readonly status: AdminOtpChallengeStatus;
  readonly size?: BadgeSize;
}

const STATUS_PRESENTATION: Record<
  AdminOtpChallengeStatus,
  { label: string; variant: BadgeVariant }
> = {
  [AdminOtpChallengeStatus.PENDING]: {
    label: 'Pending',
    variant: 'warning',
  },
  [AdminOtpChallengeStatus.VERIFIED]: {
    label: 'Verified',
    variant: 'success',
  },
  [AdminOtpChallengeStatus.EXPIRED]: {
    label: 'Expired',
    variant: 'danger',
  },
  [AdminOtpChallengeStatus.CANCELLED]: {
    label: 'Cancelled',
    variant: 'default',
  },
  [AdminOtpChallengeStatus.FAILED]: {
    label: 'Failed',
    variant: 'danger',
  },
};

export function OtpChallengeStatusBadge({
  status,
  size = 'sm',
}: OtpChallengeStatusBadgeProps) {
  const presentation = STATUS_PRESENTATION[status];

  return (
    <Badge size={size} variant={presentation.variant}>
      {presentation.label}
    </Badge>
  );
}