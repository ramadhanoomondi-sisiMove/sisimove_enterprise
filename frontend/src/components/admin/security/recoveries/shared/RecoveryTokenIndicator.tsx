
// =============================================================================
// sisiMove Admin — Recovery Token Indicator
// =============================================================================
//
// Displays whether a Recovery has an associated recovery token.
//
// Security:
// - Displays only the boolean presence indicator.
// - Never renders a raw recovery token.
// - Never renders recoveryTokenHash.
//
// =============================================================================

import { Badge } from '@/components/ui';

// =============================================================================
// Props
// =============================================================================

export interface RecoveryTokenIndicatorProps {
  readonly hasRecoveryToken: boolean;
  readonly size?: 'sm' | 'md';
}

// =============================================================================
// Component
// =============================================================================

export function RecoveryTokenIndicator({
  hasRecoveryToken,
  size = 'sm',
}: RecoveryTokenIndicatorProps) {
  return (
    <Badge
      size={size}
      variant={hasRecoveryToken ? 'success' : 'default'}
    >
      {hasRecoveryToken ? 'Present' : 'Absent'}
    </Badge>
  );
}
