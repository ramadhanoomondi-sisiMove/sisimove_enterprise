
// =============================================================================
// sisiMove Admin — Recovery Type Badge
// =============================================================================
//
// Displays the classification of a Recovery.
//
// =============================================================================

import { Badge } from '@/components/ui';

import type {
  AdminRecoveryType,
} from '@/features/admin/security/recoveries/models';

// =============================================================================
// Props
// =============================================================================

export interface RecoveryTypeBadgeProps {
  readonly type: AdminRecoveryType;
  readonly size?: 'sm' | 'md';
}

// =============================================================================
// Presentation
// =============================================================================

const TYPE_LABELS: Record<AdminRecoveryType, string> = {
  PASSWORD_RESET: 'Password reset',
  ACCOUNT_RECOVERY: 'Account recovery',
};

// =============================================================================
// Component
// =============================================================================

export function RecoveryTypeBadge({
  type,
  size = 'sm',
}: RecoveryTypeBadgeProps) {
  return (
    <Badge
      size={size}
      variant="brand"
    >
      {TYPE_LABELS[type] ?? type}
    </Badge>
  );
}
