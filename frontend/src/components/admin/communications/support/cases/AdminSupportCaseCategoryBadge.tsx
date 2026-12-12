
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Case Category Badge
 * -----------------------------------------------------------------------------
 *
 * Displays the category assigned to a Support case.
 *
 * Responsibilities:
 *
 * - Display a human-readable Support case category.
 * - Apply consistent badge styling.
 * - Support configurable badge sizing.
 * - Reuse centralized Support category labels.
 * - Reuse the shared application Badge primitive.
 *
 * Design principles:
 *
 * - Presentational component.
 * - No API calls or data fetching.
 * - No internal state.
 * - No duplicated category-label mappings.
 * - Uses backend-defined Support case categories.
 *
 * -------------------------------------------------------------------------- */

import {
  Badge,
} from '@/components/ui';

import type {
  BadgeSize,
} from '@/components/ui';

import {
  AdminSupportCaseCategory,
} from '@/features/admin/communications/support';

import {
  getAdminSupportCaseCategoryLabel,
} from '@/features/admin/communications/support/utils';

// =============================================================================
// Component Props
// =============================================================================

export interface AdminSupportCaseCategoryBadgeProps {
  /**
   * Backend-defined Support case category.
   */
  category: AdminSupportCaseCategory;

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

export function AdminSupportCaseCategoryBadge({
  category,
  size = 'sm',
  className,
}: AdminSupportCaseCategoryBadgeProps) {
  // ---------------------------------------------------------------------------
  // Resolve Category Label
  // ---------------------------------------------------------------------------

  const label = getAdminSupportCaseCategoryLabel(category);

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <Badge
      variant="outline"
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

export default AdminSupportCaseCategoryBadge;
