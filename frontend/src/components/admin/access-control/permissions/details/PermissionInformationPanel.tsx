import type {
  AdminPermission,
} from '@/features/admin/access-control/permissions/models';

import {
  Card,
} from '@/components/ui';

import {
  PermissionPublicId,
  PermissionSystemBadge,
  PermissionStatusBadge,
} from '../shared';

export interface PermissionInformationPanelProps {
  readonly permission: AdminPermission;
  readonly className?: string;
}

export function PermissionInformationPanel({
  permission,
  className,
}: PermissionInformationPanelProps) {
  return (
    <Card
      className={className}
      padding="md"
    >
      <div className="space-y-4">
        <div>
          <h2 className="text-base font-semibold text-[var(--foreground)]">
            Permission information
          </h2>

          <p className="mt-1 text-sm text-[var(--foreground-secondary)]">
            General identification and ownership information.
          </p>
        </div>

        <div className="space-y-4">
          <div className="space-y-1">
            <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
              Permission name
            </p>

            <p className="text-sm font-medium text-[var(--foreground)]">
              {permission.name}
            </p>
          </div>

          <div className="space-y-1">
            <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
              Public identifier
            </p>

            <PermissionPublicId
              publicId={permission.publicId}
            />
          </div>

          <div className="space-y-1">
            <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
              Permission type
            </p>

            <PermissionSystemBadge
              isSystem={permission.isSystem}
            />
          </div>

          <div className="space-y-1">
            <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
              Current status
            </p>

            <PermissionStatusBadge
              isActive={permission.isActive}
            />
          </div>

          <div className="space-y-1">
            <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
              Description
            </p>

            <p className="whitespace-pre-wrap text-sm leading-6 text-[var(--foreground-secondary)]">
              {permission.description?.trim() || 'No description provided.'}
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
}