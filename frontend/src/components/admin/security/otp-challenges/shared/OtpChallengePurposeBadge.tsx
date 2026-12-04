import { Badge } from '@/components/ui';
import { AdminOtpChallengePurpose } from '@/features/admin/security/otp-challenges';

import type { BadgeSize } from '@/components/ui';

export interface OtpChallengePurposeBadgeProps {
  readonly purpose: AdminOtpChallengePurpose;
  readonly size?: BadgeSize;
}

const PURPOSE_LABELS: Record<AdminOtpChallengePurpose, string> = {
  [AdminOtpChallengePurpose.EMAIL_VERIFICATION]: 'Email verification',
  [AdminOtpChallengePurpose.PHONE_VERIFICATION]: 'Phone verification',
  [AdminOtpChallengePurpose.PASSWORD_RESET]: 'Password reset',
  [AdminOtpChallengePurpose.ACCOUNT_RECOVERY]: 'Account recovery',
};

export function OtpChallengePurposeBadge({
  purpose,
  size = 'sm',
}: OtpChallengePurposeBadgeProps) {
  return (
    <Badge size={size} variant="outline">
      {PURPOSE_LABELS[purpose]}
    </Badge>
  );
}