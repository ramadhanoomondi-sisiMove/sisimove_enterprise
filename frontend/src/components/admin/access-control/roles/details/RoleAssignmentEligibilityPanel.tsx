import { Card } from '@/components/ui';

import type {
  AdminRole,
} from '@/features/admin/access-control/roles/models';

import {
  RoleAssignmentBadge,
} from '../shared';

// =============================================================================
// Types
// =============================================================================

export interface RoleAssignmentEligibilityPanelProps {
  readonly role: AdminRole;
}

// =============================================================================
// Role Assignment Eligibility Panel
// =============================================================================

export function RoleAssignmentEligibilityPanel({
  role,
}: RoleAssignmentEligibilityPanelProps) {
  return (
    <Card padding="md" className="min-w-0">
      <div className="space-y-5">
        <div>
          <h2 className="text-base font-semibold text-[var(--foreground)]">
            Assignment Eligibility
          </h2>

          <p className="mt-1 text-sm text-[var(--foreground-muted)]">
            Backend-reported eligibility for assigning this role.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-sm font-medium text-[var(--foreground)]">
              Can be assigned
            </p>

            <p className="mt-1 text-xs text-[var(--foreground-muted)]">
              Eligibility is determined by the backend role rules.
            </p>
          </div>

          <RoleAssignmentBadge
            canBeAssigned={role.canBeAssigned}
          />
        </div>

        <div className="rounded-[var(--radius-md)] bg-[var(--background-subtle)] p-3">
          <p className="text-xs leading-relaxed text-[var(--foreground-muted)]">
            {role.canBeAssigned
              ? 'The backend currently reports this role as eligible for assignment.'
              : 'The backend currently reports this role as ineligible for assignment.'}
          </p>
        </div>
      </div>
    </Card>
  );
}

export default RoleAssignmentEligibilityPanel;