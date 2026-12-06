import { Card } from '@/components/ui';

import type {
  AdminRole,
} from '@/features/admin/access-control/roles/models';

import {
  RoleCode,
  RoleName,
  RolePublicId,
} from '../shared';

// =============================================================================
// Types
// =============================================================================

export interface RoleInformationPanelProps {
  readonly role: AdminRole;
}

// =============================================================================
// Role Information Panel
// =============================================================================

export function RoleInformationPanel({
  role,
}: RoleInformationPanelProps) {
  return (
    <Card padding="md" className="min-w-0">
      <div className="space-y-5">
        <div>
          <h2 className="text-base font-semibold text-[var(--foreground)]">
            Role Information
          </h2>

          <p className="mt-1 text-sm text-[var(--foreground-muted)]">
            Core identity and descriptive information for this role.
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <p className="mb-2 text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
              Role name
            </p>

            <RoleName
              name={role.name}
              description={role.description}
            />
          </div>

          <div>
            <p className="mb-2 text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
              Role code
            </p>

            <RoleCode code={role.code} />
          </div>

          <div>
            <p className="mb-2 text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
              Public ID
            </p>

            <RolePublicId publicId={role.publicId} />
          </div>
        </div>
      </div>
    </Card>
  );
}

export default RoleInformationPanel;