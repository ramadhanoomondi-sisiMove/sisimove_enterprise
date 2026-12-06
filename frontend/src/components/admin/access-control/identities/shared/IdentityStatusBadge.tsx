
import { Badge } from '@/components/ui/badge';

import type {
  AdminIdentityStatus,
} from '@/features/admin/access-control/identities/models/admin-identity.enums';

interface IdentityStatusBadgeProps {
  readonly status: AdminIdentityStatus;
}

const STATUS_VARIANTS = {
  PENDING: 'warning',
  ACTIVE: 'success',
  SUSPENDED: 'danger',
  CLOSED: 'default',
} as const;

const STATUS_LABELS = {
  PENDING: 'Pending',
  ACTIVE: 'Active',
  SUSPENDED: 'Suspended',
  CLOSED: 'Closed',
} as const;

export function IdentityStatusBadge({
  status,
}: IdentityStatusBadgeProps) {
  return (
    <Badge
      variant={STATUS_VARIANTS[status]}
      size="sm"
    >
      {STATUS_LABELS[status]}
    </Badge>
  );
}
