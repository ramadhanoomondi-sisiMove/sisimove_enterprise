
// -----------------------------------------------------------------------------
// sisiMove Admin — Session Expiry Status
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Present the Session expiry timestamp.
// - Distinguish expired from future expiry timestamps.
// - Optionally indicate an explicitly configured expiry window.
// - Avoid changing Session status or lifecycle state.
//
// -----------------------------------------------------------------------------

import { Badge } from '@/components/ui';

import {
  SessionDate,
} from './SessionDate';

// =============================================================================
// Types
// =============================================================================

export interface SessionExpiryStatusProps {
  readonly expiresAt: string;
  readonly expiringWithinMs?: number;
  readonly className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function SessionExpiryStatus({
  expiresAt,
  expiringWithinMs,
  className,
}: SessionExpiryStatusProps) {
  const expiryTimestamp = new Date(expiresAt).getTime();
  const now = Date.now();

  const isValid =
    Number.isFinite(expiryTimestamp);

  const isExpired =
    isValid && expiryTimestamp <= now;

  const isExpiringSoon =
    isValid &&
    !isExpired &&
    expiringWithinMs !== undefined &&
    expiringWithinMs >= 0 &&
    expiryTimestamp - now <= expiringWithinMs;

  if (!isValid) {
    return (
      <span
        className={[
          'text-sm',
          'text-[var(--foreground-muted)]',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
      >
        Invalid expiry date
      </span>
    );
  }

  return (
    <div
      className={[
        'flex',
        'flex-wrap',
        'items-center',
        'gap-2',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <SessionDate
        value={expiresAt}
      />

      {isExpired ? (
        <Badge variant="warning" size="sm">
          Expired
        </Badge>
      ) : isExpiringSoon ? (
        <Badge variant="warning" size="sm">
          Expiring soon
        </Badge>
      ) : (
        <Badge variant="success" size="sm">
          Not expired
        </Badge>
      )}
    </div>
  );
}

export default SessionExpiryStatus;
