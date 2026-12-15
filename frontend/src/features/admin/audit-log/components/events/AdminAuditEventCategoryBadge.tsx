
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Audit Event Category Badge
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 * - Display the category of an audit event.
 * - Map known categories to semantic badge variants.
 * - Provide a readable fallback for unexpected category values.
 * - Remain presentation-only.
 *
 * -----------------------------------------------------------------------------
 */

import {
  Badge,
  type BadgeVariant,
} from '@/components/ui';

import {
  AdminAuditEventCategory,
} from '../../models/enums';


// =============================================================================
// Props
// =============================================================================

export interface AdminAuditEventCategoryBadgeProps {
  readonly category: AdminAuditEventCategory;
  readonly className?: string;
}


// =============================================================================
// Category Presentation
// =============================================================================

interface CategoryPresentation {
  readonly label: string;
  readonly variant: BadgeVariant;
}

const CATEGORY_PRESENTATION: Record<
  AdminAuditEventCategory,
  CategoryPresentation
> = {
  [AdminAuditEventCategory.DOMAIN]: {
    label: 'Domain',
    variant: 'brand',
  },

  [AdminAuditEventCategory.INTEGRATION]: {
    label: 'Integration',
    variant: 'warning',
  },

  [AdminAuditEventCategory.SECURITY]: {
    label: 'Security',
    variant: 'danger',
  },

  [AdminAuditEventCategory.PLATFORM_OWNERSHIP]: {
    label: 'Platform ownership',
    variant: 'success',
  },
};


// =============================================================================
// Component
// =============================================================================

export function AdminAuditEventCategoryBadge({
  category,
  className,
}: AdminAuditEventCategoryBadgeProps) {
  const presentation = CATEGORY_PRESENTATION[category];

  return (
    <Badge
      variant={presentation?.variant ?? 'secondary'}
      size="sm"
      className={className}
    >
      {presentation?.label ?? 'Unknown category'}
    </Badge>
  );
}


// =============================================================================
// Default Export
// =============================================================================

export default AdminAuditEventCategoryBadge;
