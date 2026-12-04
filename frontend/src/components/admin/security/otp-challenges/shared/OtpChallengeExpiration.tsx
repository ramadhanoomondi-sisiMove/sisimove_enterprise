import { Badge } from '@/components/ui';
import { AdminOtpChallengeStatus } from '@/features/admin/security/otp-challenges';
import { formatDateTime } from '@/foundation';

export interface OtpChallengeExpirationProps {
  readonly expiresAt: string;
  readonly status: AdminOtpChallengeStatus;
}

export function OtpChallengeExpiration({
  expiresAt,
  status,
}: OtpChallengeExpirationProps) {
  const expirationDate = new Date(expiresAt);

  const isValidDate = !Number.isNaN(expirationDate.getTime());

  const isExpired =
    status === AdminOtpChallengeStatus.EXPIRED ||
    (isValidDate && expirationDate.getTime() <= Date.now());

  if (!isValidDate) {
    return (
      <span className="text-sm text-[var(--foreground-muted)]">
        Invalid expiration date
      </span>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-sm text-[var(--foreground-secondary)]">
        {formatDateTime(expirationDate)}
      </span>

      {isExpired && (
        <Badge size="sm" variant="danger">
          Expired
        </Badge>
      )}
    </div>
  );
}