import { Card } from '@/components/ui';

import type {
  AdminRole,
} from '@/features/admin/access-control/roles/models';

import {
  RoleDisplayOrder,
  RoleSystemBadge,
} from '../shared';

// =============================================================================
// Types
// =============================================================================

export interface RoleDefinitionPanelProps {
  readonly role: AdminRole;
}

// =============================================================================
// Role Definition Panel
// =============================================================================

export function RoleDefinitionPanel({
  role,
}: RoleDefinitionPanelProps) {
  return (
    <Card padding="md" className="min-w-0">
      <div className="space-y-5">
        <div>
          <h2 className="text-base font-semibold text-[var(--foreground)]">
            Role Definition
          </h2>

          <p className="mt-1 text-sm text-[var(--foreground-muted)]">
            Configuration and classification of this role.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
              Display order
            </p>

            <RoleDisplayOrder
              displayOrder={role.displayOrder}
            />
          </div>

          <div className="space-y-2">
            <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
              Role classification
            </p>

            {role.isSystem ? (
              <RoleSystemBadge isSystem={role.isSystem} />
            ) : (
              <span className="text-sm text-[var(--foreground-secondary)]">
                Custom role
              </span>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}

export default RoleDefinitionPanel;