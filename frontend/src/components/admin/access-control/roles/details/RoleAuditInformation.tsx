import { Card } from '@/components/ui';

import {
  formatDateTime,
} from '@/foundation';

import type {
  AdminRole,
} from '@/features/admin/access-control/roles/models';

// =============================================================================
// Types
// =============================================================================

export interface RoleAuditInformationProps {
  readonly role: AdminRole;
}

// =============================================================================
// Helpers
// =============================================================================

function formatAuditDate(
  value: string | Date | null | undefined,
): string {
  if (!value) {
    return 'Not available';
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return 'Not available';
  }

  return formatDateTime(date);
}

// =============================================================================
// Role Audit Information
// =============================================================================

export function RoleAuditInformation({
  role,
}: RoleAuditInformationProps) {
  return (
    <Card padding="md" className="min-w-0">
      <div className="space-y-5">
        <div>
          <h2 className="text-base font-semibold text-[var(--foreground)]">
            Audit Information
          </h2>

          <p className="mt-1 text-sm text-[var(--foreground-muted)]">
            Record creation and last modification timestamps.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
              Created at
            </p>

            <time
              dateTime={role.createdAt}
              className="block text-sm text-[var(--foreground)]"
            >
              {formatAuditDate(role.createdAt)}
            </time>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
              Last updated
            </p>

            <time
              dateTime={role.updatedAt}
              className="block text-sm text-[var(--foreground)]"
            >
              {formatAuditDate(role.updatedAt)}
            </time>
          </div>
        </div>
      </div>
    </Card>
  );
}

export default RoleAuditInformation;