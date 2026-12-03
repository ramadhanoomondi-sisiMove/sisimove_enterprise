
// -----------------------------------------------------------------------------
// sisiMove Admin — Session Revocation Reason
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Present the canonical Session revocation reason.
// - Provide readable labels for known backend enum values.
// - Preserve unknown values without inventing a classification.
//
// -----------------------------------------------------------------------------

import { Badge } from '@/components/ui';

import type {
  AdminSessionRevocationReason,
} from '@/features/admin/security/sessions/models/admin-session.enums';

// =============================================================================
// Types
// =============================================================================

export interface SessionRevocationReasonProps {
  readonly reason?: AdminSessionRevocationReason | string;
  readonly emptyLabel?: string;
  readonly className?: string;
}

// =============================================================================
// Labels
// =============================================================================

const REVOCATION_REASON_LABELS: Record<
  AdminSessionRevocationReason,
  string
> = {
  USER_LOGOUT: 'User logout',
  PASSWORD_CHANGED: 'Password changed',
  PASSWORD_RESET: 'Password reset',
  ACCOUNT_LOCKED: 'Account locked',
  ACCOUNT_DISABLED: 'Account disabled',
  DEVICE_REVOKED: 'Device revoked',
  TOKEN_REUSE: 'Token reuse',
  SESSION_EXPIRED: 'Session expired',
  SYSTEM: 'System',
};

// =============================================================================
// Component
// =============================================================================

export function SessionRevocationReason({
  reason,
  emptyLabel = 'Not revoked',
  className,
}: SessionRevocationReasonProps) {
  if (!reason) {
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
        {emptyLabel}
      </span>
    );
  }

  const label =
    REVOCATION_REASON_LABELS[
      reason as AdminSessionRevocationReason
    ] ?? reason;

  return (
    <Badge
      variant="default"
      size="sm"
      className={className}
    >
      {label}
    </Badge>
  );
}

export default SessionRevocationReason;
