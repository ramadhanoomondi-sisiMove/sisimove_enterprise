
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Case Status Badge
 * -----------------------------------------------------------------------------
 *
 * Displays the lifecycle status of a Support case.
 *
 * Responsibilities:
 *
 * - Display a human-readable Support case status.
 * - Apply the appropriate visual variant.
 * - Support configurable badge sizing.
 * - Reuse centralized Support status labels and variants.
 * - Reuse the shared application Badge primitive.
 *
 * Design principles:
 *
 * - Presentational component.
 * - No API calls or data fetching.
 * - No internal state.
 * - No duplicated status-label mappings.
 * - Uses backend-defined Support case statuses.
 *
 * -------------------------------------------------------------------------- */

import {
  Badge,
} from '@/components/ui';

import type {
  BadgeSize,
} from '@/components/ui';

import {
  AdminSupportCaseStatus,
} from '@/features/admin/communications/support';

import {
  getAdminSupportCaseStatusLabel,
  getAdminSupportCaseStatusVariant,
} from '@/features/admin/communications/support/utils';

// =============================================================================
// Component Props
// =============================================================================

export interface AdminSupportCaseStatusBadgeProps {
  /**
   * Backend-defined Support case status.
   */
  status: AdminSupportCaseStatus;

  /**
   * Badge size.
   *
   * Defaults to sm.
   */
  size?: BadgeSize;

  /**
   * Optional additional CSS classes.
   */
  className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function AdminSupportCaseStatusBadge({
  status,
  size = 'sm',
  className,
}: AdminSupportCaseStatusBadgeProps) {
  // ---------------------------------------------------------------------------
  // Resolve Status Presentation
  // ---------------------------------------------------------------------------

  const label = getAdminSupportCaseStatusLabel(status);

  const variant = getAdminSupportCaseStatusVariant(status);

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <Badge
      variant={variant}
      size={size}
      className={className}
    >
      {label}
    </Badge>
  );
}

// =============================================================================
// Default Export
// =============================================================================

export default AdminSupportCaseStatusBadge;
