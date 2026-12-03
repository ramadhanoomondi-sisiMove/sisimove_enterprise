
// -----------------------------------------------------------------------------
// sisiMove Admin — Authentication Lock Status
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Present whether an Authentication is currently locked.
// - Display available lock metadata.
// - Keep lock presentation separate from failure-count presentation.
//
// -----------------------------------------------------------------------------

import type {
  AdminAuthenticationStatus,
} from '@/features/admin/security/authentications/models';

import { Badge } from '@/components/ui';

import { AuthenticationDate } from './AuthenticationDate';

// =============================================================================
// Types
// =============================================================================

export interface AuthenticationLockStatusProps {
  readonly status: AdminAuthenticationStatus;
  readonly lockReason?: string | null;
  readonly lockedUntil?: string | null;
}

// =============================================================================
// Component
// =============================================================================

export function AuthenticationLockStatus({
  status,
  lockReason,
  lockedUntil,
}: AuthenticationLockStatusProps) {
  const isLocked = status === 'LOCKED';

  if (!isLocked) {
    return (
      <Badge variant="default" size="sm">
        Not locked
      </Badge>
    );
  }

  return (
    <div className="flex flex-col items-start gap-1.5">
      <Badge variant="danger" size="sm">
        Locked
      </Badge>

      {lockReason && (
        <span className="text-xs text-[var(--foreground-secondary)]">
          {lockReason}
        </span>
      )}

      {lockedUntil && (
        <span className="text-xs text-[var(--foreground-muted)]">
          Until{' '}
          <AuthenticationDate
            value={lockedUntil}
            format="dateTime"
          />
        </span>
      )}
    </div>
  );
}
