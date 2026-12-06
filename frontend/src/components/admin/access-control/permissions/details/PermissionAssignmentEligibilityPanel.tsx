import type {
  AdminPermission,
} from '@/features/admin/access-control/permissions/models';

import {
  Card,
} from '@/components/ui';

import {
  PermissionAssignmentBadge,
} from '../shared';

export interface PermissionAssignmentEligibilityPanelProps {
  readonly permission: AdminPermission;
  readonly className?: string;
}

export function PermissionAssignmentEligibilityPanel({
  permission,
  className,
}: PermissionAssignmentEligibilityPanelProps) {
  return (
    <Card
      className={className}
      padding="md"
    >
      <div className="space-y-4">
        <div>
          <h2 className="text-base font-semibold text-[var(--foreground)]">
            Assignment eligibility
          </h2>

          <p className="mt-1 text-sm text-[var(--foreground-secondary)]">
            Backend-reported eligibility for role assignment.
          </p>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
            Assignment status
          </p>

          <PermissionAssignmentBadge
            canBeAssigned={permission.canBeAssigned}
          />
        </div>

        <div className="rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--background-subtle)] p-3">
          <p className="text-sm font-medium text-[var(--foreground)]">
            {permission.canBeAssigned
              ? 'Assignment is permitted'
              : 'Assignment is not permitted'}
          </p>

          <p className="mt-1 text-xs leading-5 text-[var(--foreground-secondary)]">
            {permission.canBeAssigned
              ? 'The backend currently identifies this permission as eligible for assignment.'
              : 'The backend currently identifies this permission as ineligible for assignment.'}
          </p>
        </div>

        <p className="text-xs leading-5 text-[var(--foreground-muted)]">
          This value is authoritative backend data. Actual role assignment operations are handled separately by the Role Permissions module.
        </p>
      </div>
    </Card>
  );
}