
// -----------------------------------------------------------------------------
// sisiMove Admin — Authentication Status Badge
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Display an Authentication lifecycle status.
// - Apply consistent semantic badge variants.
// - Remain presentation-only.
//
// -----------------------------------------------------------------------------

import { Badge } from '@/components/ui';

import type {
  AdminAuthenticationStatus,
} from '@/features/admin/security/authentications/models';

// =============================================================================
// Types
// =============================================================================

export interface AuthenticationStatusBadgeProps {
  readonly status: AdminAuthenticationStatus;
  readonly size?: 'sm' | 'md';
}

// =============================================================================
// Status Presentation
// =============================================================================

const statusPresentation: Record<
  AdminAuthenticationStatus,
  {
    readonly label: string;
    readonly variant:
      | 'default'
      | 'success'
      | 'warning'
      | 'danger';
  }
> = {
  PENDING: {
    label: 'Pending',
    variant: 'warning',
  },

  ACTIVE: {
    label: 'Active',
    variant: 'success',
  },

  LOCKED: {
    label: 'Locked',
    variant: 'danger',
  },

  DISABLED: {
    label: 'Disabled',
    variant: 'default',
  },
};

// =============================================================================
// Component
// =============================================================================

export function AuthenticationStatusBadge({
  status,
  size = 'sm',
}: AuthenticationStatusBadgeProps) {
  const presentation = statusPresentation[status];

  return (
    <Badge
      variant={presentation.variant}
      size={size}
      aria-label={`Authentication status: ${presentation.label}`}
    >
      {presentation.label}
    </Badge>
  );
}
