
'use client';

import type {
  AdminIdentity,
} from '@/features/admin/access-control/identities/models/admin-identity.model';

import {
  Card,
} from '@/components/ui';

export interface IdentityAuthorizationPanelProps {
  readonly identity: AdminIdentity;
}

export function IdentityAuthorizationPanel({
  identity,
}: IdentityAuthorizationPanelProps) {
  const activeAssignments = identity.roles.filter(
    (assignment) => !assignment.revokedAt,
  );

  const expiredAssignments = activeAssignments.filter(
    (assignment) =>
      assignment.expiresAt &&
      new Date(assignment.expiresAt).getTime() <= Date.now(),
  );

  const effectiveAssignments =
    activeAssignments.length - expiredAssignments.length;

  return (
    <Card className="space-y-4 p-5">
      <div>
        <h3 className="text-sm font-semibold text-[var(--foreground)]">
          Authorization Summary
        </h3>
        <p className="mt-1 text-sm text-[var(--foreground-muted)]">
          Summary of role assignments associated with this identity.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-[var(--radius-md)] bg-[var(--background-subtle)] p-3">
          <p className="text-xs text-[var(--foreground-muted)]">
            Total assignments
          </p>
          <p className="mt-1 text-2xl font-semibold text-[var(--foreground)]">
            {identity.roles.length}
          </p>
        </div>

        <div className="rounded-[var(--radius-md)] bg-[var(--background-subtle)] p-3">
          <p className="text-xs text-[var(--foreground-muted)]">
            Effective assignments
          </p>
          <p className="mt-1 text-2xl font-semibold text-[var(--foreground)]">
            {effectiveAssignments}
          </p>
        </div>
      </div>

      <p className="text-xs text-[var(--foreground-muted)]">
        Effective assignments are calculated from the returned assignment
        records and their expiry and revocation timestamps. Actual
        authorization remains enforced by the backend.
      </p>
    </Card>
  );
}
