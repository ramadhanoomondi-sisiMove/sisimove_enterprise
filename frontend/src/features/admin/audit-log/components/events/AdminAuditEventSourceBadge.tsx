
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Audit Event Source Badge
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 * - Display the persistence source of an audit event.
 * - Distinguish Stored Events from Platform Ownership audit events.
 * - Use consistent source labels and badge variants.
 * - Provide a readable fallback for unexpected source values.
 * - Remain presentation-only.
 *
 * -----------------------------------------------------------------------------
 */

import {
  Badge,
  type BadgeVariant,
} from '@/components/ui';

import {
  AdminAuditEventSource,
} from '../../models/enums';


// =============================================================================
// Props
// =============================================================================

export interface AdminAuditEventSourceBadgeProps {
  readonly source: AdminAuditEventSource;
  readonly className?: string;
}


// =============================================================================
// Source Presentation
// =============================================================================

interface SourcePresentation {
  readonly label: string;
  readonly variant: BadgeVariant;
}

const SOURCE_PRESENTATION: Record<
  AdminAuditEventSource,
  SourcePresentation
> = {
  [AdminAuditEventSource.STORED_EVENT]: {
    label: 'Stored event',
    variant: 'outline',
  },

  [AdminAuditEventSource.PLATFORM_OWNERSHIP]: {
    label: 'Platform ownership',
    variant: 'brand',
  },
};


// =============================================================================
// Component
// =============================================================================

export function AdminAuditEventSourceBadge({
  source,
  className,
}: AdminAuditEventSourceBadgeProps) {
  const presentation = SOURCE_PRESENTATION[source];

  return (
    <Badge
      variant={presentation?.variant ?? 'secondary'}
      size="sm"
      className={className}
    >
      {presentation?.label ?? 'Unknown source'}
    </Badge>
  );
}


// =============================================================================
// Default Export
// =============================================================================

export default AdminAuditEventSourceBadge;
