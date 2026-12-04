
'use client';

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

import { useState } from 'react';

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
  // ---------------------------------------------------------------------------
  // Reference Time
  // ---------------------------------------------------------------------------
  // Capture the reference time once when the component mounts.
  // Avoid calling Date.now() directly during render.

  const [referenceTime] = useState<number>(
    () => Date.now(),
  );

  // ---------------------------------------------------------------------------
  // Expiry Calculations
  // ---------------------------------------------------------------------------

  const expiryTimestamp = new Date(expiresAt).getTime();

  const isValid =
    Number.isFinite(expiryTimestamp);

  const isExpired =
    isValid && expiryTimestamp <= referenceTime;

  const isExpiringSoon =
    isValid &&
    !isExpired &&
    expiringWithinMs !== undefined &&
    expiringWithinMs >= 0 &&
    expiryTimestamp - referenceTime <= expiringWithinMs;

  // ---------------------------------------------------------------------------
  // Invalid Expiry Date
  // ---------------------------------------------------------------------------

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

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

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
