
import { Button } from '@/components/ui';

import type {
  AdminRole,
} from '@/features/admin/access-control/roles/models';

// =============================================================================
// Types
// =============================================================================

export interface RoleActionsMenuProps {
  readonly role: AdminRole;
  readonly onActivate?: (role: AdminRole) => void;
  readonly onDeactivate?: (role: AdminRole) => void;
  readonly className?: string;
}

// =============================================================================
// Role Actions Menu
// =============================================================================

export function RoleActionsMenu({
  role,
  onActivate,
  onDeactivate,
  className,
}: RoleActionsMenuProps) {
  return (
    <div
      className={className ?? 'flex flex-wrap items-center gap-2'}
      aria-label={`Actions for ${role.name}`}
    >
      {role.isActive ? (
        <Button
          type="button"
          size="sm"
          variant="outline"
          onClick={() => onDeactivate?.(role)}
          disabled={!onDeactivate}
        >
          Deactivate
        </Button>
      ) : (
        <Button
          type="button"
          size="sm"
          variant="outline"
          onClick={() => onActivate?.(role)}
          disabled={!onActivate}
        >
          Activate
        </Button>
      )}
    </div>
  );
}
