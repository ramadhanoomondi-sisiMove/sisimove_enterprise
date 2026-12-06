
// =============================================================================
// sisiMove Admin — Recovery Usability Badge
// =============================================================================
//
// Displays backend-derived Recovery usability.
//
// The component does not calculate usability from status or expiry.
//
// =============================================================================

import { Badge } from '@/components/ui';

import type {
  AdminRecovery,
} from '@/features/admin/security/recoveries/models';

// =============================================================================
// Props
// =============================================================================

export interface RecoveryUsabilityBadgeProps {
  readonly recovery: Pick<
    AdminRecovery,
    'isUsable' | 'isNotUsable'
  >;
  readonly size?: 'sm' | 'md';
}

// =============================================================================
// Component
// =============================================================================

export function RecoveryUsabilityBadge({
  recovery,
  size = 'sm',
}: RecoveryUsabilityBadgeProps) {
  if (recovery.isUsable) {
    return (
      <Badge variant="success" size={size}>
        Usable
      </Badge>
    );
  }

  if (recovery.isNotUsable) {
    return (
      <Badge variant="default" size={size}>
        Not usable
      </Badge>
    );
  }

  return (
    <Badge variant="warning" size={size}>
      Unknown
    </Badge>
  );
}
