import { Card } from '@/components/ui';

import type {
  AdminRole,
} from '@/features/admin/access-control/roles/models';

import {
  RoleStatusBadge,
} from '../shared';

// =============================================================================
// Types
// =============================================================================

export interface RoleLifecyclePanelProps {
  readonly role: AdminRole;
}

// =============================================================================
// Role Lifecycle Panel
// =============================================================================

export function RoleLifecyclePanel({
  role,
}: RoleLifecyclePanelProps) {
  return (
    <Card padding="md" className="min-w-0">
      <div className="space-y-5">
        <div>
          <h2 className="text-base font-semibold text-[var(--foreground)]">
            Role Lifecycle
          </h2>

          <p className="mt-1 text-sm text-[var(--foreground-muted)]">
            Current lifecycle state of this role.
          </p>
        </div>

        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-sm text-[var(--foreground-secondary)]">
              Current status
            </span>

            <RoleStatusBadge isActive={role.isActive} />
          </div>

          <div className="rounded-[var(--radius-md)] bg-[var(--background-subtle)] p-3">
            <p className="text-sm font-medium text-[var(--foreground)]">
              {role.isActive
                ? 'This role is active'
                : 'This role is inactive'}
            </p>

            <p className="mt-1 text-xs leading-relaxed text-[var(--foreground-muted)]">
              {role.isActive
                ? 'The role is currently enabled. Its assignment eligibility is determined separately by the backend.'
                : 'The role is currently deactivated. Its lifecycle state is managed through the role activation operations.'}
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
}

export default RoleLifecyclePanel;