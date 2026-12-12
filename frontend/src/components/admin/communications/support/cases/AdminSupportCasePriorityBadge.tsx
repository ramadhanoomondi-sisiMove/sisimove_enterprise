
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Case Priority Badge
 * -----------------------------------------------------------------------------
 *
 * Displays the priority level assigned to a Support case.
 *
 * Responsibilities:
 *
 * - Display a human-readable Support case priority.
 * - Apply the appropriate visual variant.
 * - Support configurable badge sizing.
 * - Reuse centralized Support priority labels and variants.
 * - Reuse the shared application Badge primitive.
 *
 * Design principles:
 *
 * - Presentational component.
 * - No API calls or data fetching.
 * - No internal state.
 * - No duplicated priority-label mappings.
 * - Uses backend-defined Support case priorities.
 *
 * -------------------------------------------------------------------------- */

import {
  Badge,
} from '@/components/ui';

import type {
  BadgeSize,
} from '@/components/ui';

import {
  AdminSupportCasePriority,
} from '@/features/admin/communications/support';

import {
  getAdminSupportCasePriorityLabel,
  getAdminSupportCasePriorityVariant,
} from '@/features/admin/communications/support/utils';

// =============================================================================
// Component Props
// =============================================================================

export interface AdminSupportCasePriorityBadgeProps {
  /**
   * Backend-defined Support case priority.
   */
  priority: AdminSupportCasePriority;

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

export function AdminSupportCasePriorityBadge({
  priority,
  size = 'sm',
  className,
}: AdminSupportCasePriorityBadgeProps) {
  // ---------------------------------------------------------------------------
  // Resolve Priority Presentation
  // ---------------------------------------------------------------------------

  const label = getAdminSupportCasePriorityLabel(priority);

  const variant = getAdminSupportCasePriorityVariant(priority);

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

export default AdminSupportCasePriorityBadge;
