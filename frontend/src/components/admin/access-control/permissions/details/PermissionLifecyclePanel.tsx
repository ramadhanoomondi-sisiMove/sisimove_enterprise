import type {
  AdminPermission,
} from '@/features/admin/access-control/permissions/models';

import {
  Card,
} from '@/components/ui';

import {
  PermissionStatusBadge,
} from '../shared';

export interface PermissionLifecyclePanelProps {
  readonly permission: AdminPermission;
  readonly className?: string;
}

export function PermissionLifecyclePanel({
  permission,
  className,
}: PermissionLifecyclePanelProps) {
  return (
    <Card
      className={className}
      padding="md"
    >
      <div className="space-y-4">
        <div>
          <h2 className="text-base font-semibold text-[var(--foreground)]">
            Permission lifecycle
          </h2>

          <p className="mt-1 text-sm text-[var(--foreground-secondary)]">
            Current lifecycle state of this permission.
          </p>
        </div>

        <div className="space-y-4">
          <div className="space-y-1">
            <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
              Lifecycle status
            </p>

            <PermissionStatusBadge
              isActive={permission.isActive}
            />
          </div>

          <div className="rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--background-subtle)] p-3">
            <p className="text-sm font-medium text-[var(--foreground)]">
              {permission.isActive
                ? 'This permission is active.'
                : 'This permission is inactive.'}
            </p>

            <p className="mt-1 text-xs leading-5 text-[var(--foreground-secondary)]">
              {permission.isActive
                ? 'The permission is currently marked as active by the backend.'
                : 'The permission is currently marked as inactive by the backend.'}
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
}