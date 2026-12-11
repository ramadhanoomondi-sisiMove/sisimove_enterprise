
 // -----------------------------------------------------------------------------
// sisiMove — Admin Notification Preference Category Badge
// -----------------------------------------------------------------------------
//
// Responsibilities:
//
// - Display a readable notification category label.
// - Maintain consistent category presentation across preference views.
// - Reuse the shared Badge UI primitive.
// - Keep category presentation independent of preference state.
//
// -----------------------------------------------------------------------------

import { Badge } from '@/components/ui';

import type {
  AdminNotificationType,
} from '@/features/admin/communications/notifications/models';

import {
  getAdminNotificationTypeLabel,
} from '@/features/admin/communications/notifications/utils';

// =============================================================================
// Types
// =============================================================================

export interface NotificationPreferenceCategoryBadgeProps {
  readonly type: AdminNotificationType;
  readonly className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function NotificationPreferenceCategoryBadge({
  type,
  className,
}: NotificationPreferenceCategoryBadgeProps) {
  const label = getAdminNotificationTypeLabel(type);

  return (
    <Badge
      variant="outline"
      size="sm"
      className={className}
    >
      {label}
    </Badge>
  );
}

export default NotificationPreferenceCategoryBadge;
