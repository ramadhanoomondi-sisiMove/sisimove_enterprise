
// -----------------------------------------------------------------------------
// sisiMove Admin — Session Status Badge
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Present the canonical Session status.
// - Reuse the shared design-system Badge primitive.
// - Keep status presentation separate from lifecycle decisions.
//
// -----------------------------------------------------------------------------

import { Badge } from '@/components/ui';

import type {
  AdminSessionStatus,
} from '@/features/admin/security/sessions/models/admin-session.enums';

// =============================================================================
// Types
// =============================================================================

export interface SessionStatusBadgeProps {
  readonly status: AdminSessionStatus;
}

// =============================================================================
// Component
// =============================================================================

export function SessionStatusBadge({
  status,
}: SessionStatusBadgeProps) {
  const variant = {
    ACTIVE: 'success',
    EXPIRED: 'warning',
    REVOKED: 'danger',
  } as const;

  const label = {
    ACTIVE: 'Active',
    EXPIRED: 'Expired',
    REVOKED: 'Revoked',
  } as const;

  return (
    <Badge
      variant={variant[status]}
      size="sm"
    >
      {label[status]}
    </Badge>
  );
}

export default SessionStatusBadge;
