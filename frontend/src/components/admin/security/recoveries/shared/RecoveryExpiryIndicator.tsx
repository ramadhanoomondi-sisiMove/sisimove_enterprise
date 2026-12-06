
// =============================================================================
// sisiMove Admin — Recovery Expiry Indicator
// =============================================================================
//
// Displays Recovery expiry information.
//
// Rules:
// - Backend isExpired is authoritative.
// - Remaining time is presentation-only.
// - A completed or cancelled Recovery is not relabelled as expired.
// - No lifecycle state is changed here.
//
// =============================================================================

import { Badge } from '@/components/ui';

import type {
  AdminRecovery,
} from '@/features/admin/security/recoveries/models';

// =============================================================================
// Props
// =============================================================================

export interface RecoveryExpiryIndicatorProps {
  readonly recovery: Pick<
    AdminRecovery,
    'status' | 'expiresAt' | 'isExpired'
  >;
}

// =============================================================================
// Helpers
// =============================================================================

function getRemainingTime(
  expiresAt: string,
): string | null {
  const timestamp = new Date(expiresAt).getTime();

  if (Number.isNaN(timestamp)) {
    return null;
  }

  const difference = timestamp - Date.now();

  if (difference <= 0) {
    return 'Expiry time reached';
  }

  const totalHours = Math.floor(
    difference / (1000 * 60 * 60),
  );

  if (totalHours < 1) {
    return 'Less than an hour remaining';
  }

  if (totalHours < 24) {
    return `${totalHours} hour${totalHours === 1 ? '' : 's'} remaining`;
  }

  const days = Math.floor(totalHours / 24);

  return `${days} day${days === 1 ? '' : 's'} remaining`;
}

// =============================================================================
// Component
// =============================================================================

export function RecoveryExpiryIndicator({
  recovery,
}: RecoveryExpiryIndicatorProps) {
  const terminalStatus =
    recovery.status === 'COMPLETED' ||
    recovery.status === 'CANCELLED';

  if (terminalStatus) {
    return (
      <span className="text-xs text-[var(--foreground-muted)]">
        Not applicable
      </span>
    );
  }

  if (recovery.isExpired) {
    return (
      <Badge variant="danger" size="sm">
        Expired
      </Badge>
    );
  }

  const remaining = getRemainingTime(recovery.expiresAt);

  if (!remaining) {
    return (
      <Badge variant="default" size="sm">
        Unknown expiry
      </Badge>
    );
  }

  const expiresSoon =
    remaining === 'Less than an hour remaining' ||
    remaining.includes('hour') ||
    (
      Number.isFinite(new Date(recovery.expiresAt).getTime()) &&
      new Date(recovery.expiresAt).getTime() - Date.now() <=
        7 * 24 * 60 * 60 * 1000
    );

  return (
    <div className="flex flex-col items-start gap-1">
      <Badge
        variant={expiresSoon ? 'warning' : 'success'}
        size="sm"
      >
        {expiresSoon ? 'Expiring soon' : 'Not expired'}
      </Badge>

      <span className="text-xs text-[var(--foreground-muted)]">
        {remaining}
      </span>
    </div>
  );
}
