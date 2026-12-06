import type {
  AdminPermission,
} from '@/features/admin/access-control/permissions/models';

import {
  Card,
} from '@/components/ui';

import {
  PermissionAction,
  PermissionCode,
  PermissionResource,
} from '../shared';

export interface PermissionDefinitionPanelProps {
  readonly permission: AdminPermission;
  readonly className?: string;
}

export function PermissionDefinitionPanel({
  permission,
  className,
}: PermissionDefinitionPanelProps) {
  return (
    <Card
      className={className}
      padding="md"
    >
      <div className="space-y-4">
        <div>
          <h2 className="text-base font-semibold text-[var(--foreground)]">
            Permission definition
          </h2>

          <p className="mt-1 text-sm text-[var(--foreground-secondary)]">
            The resource and action represented by this permission.
          </p>
        </div>

        <div className="space-y-4">
          <div className="space-y-1">
            <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
              Permission code
            </p>

            <PermissionCode
              code={permission.code}
            />
          </div>

          <div className="space-y-1">
            <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
              Resource
            </p>

            <PermissionResource
              resource={permission.resource}
            />
          </div>

          <div className="space-y-1">
            <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
              Action
            </p>

            <PermissionAction
              action={permission.action}
            />
          </div>
        </div>

        <div className="rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--background-subtle)] p-3">
          <p className="text-xs font-medium text-[var(--foreground-muted)]">
            Permission expression
          </p>

          <p className="mt-2 break-all font-mono text-sm text-[var(--foreground)]">
            {permission.resource}:{permission.action}
          </p>
        </div>
      </div>
    </Card>
  );
}