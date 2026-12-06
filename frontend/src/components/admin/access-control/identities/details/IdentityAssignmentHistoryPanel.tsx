
'use client';

import type {
  AdminIdentity,
} from '@/features/admin/access-control/identities/models/admin-identity.model';

import {
  Card,
  Badge,
} from '@/components/ui';

import {
  IdentityDate,
  IdentityRoleBadge,
} from '../shared';

export interface IdentityAssignmentHistoryPanelProps {
  readonly identity: AdminIdentity;
}

export function IdentityAssignmentHistoryPanel({
  identity,
}: IdentityAssignmentHistoryPanelProps) {
  const assignments = [...identity.roles].sort(
    (first, second) =>
      new Date(second.assignedAt).getTime() -
      new Date(first.assignedAt).getTime(),
  );

  return (
    <Card className="space-y-4 p-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-[var(--foreground)]">
            Role Assignment History
          </h3>
          <p className="mt-1 text-sm text-[var(--foreground-muted)]">
            Historical role assignment records for this identity.
          </p>
        </div>

        <Badge variant="default">
          {assignments.length} records
        </Badge>
      </div>

      {assignments.length === 0 ? (
        <p className="rounded-[var(--radius-md)] bg-[var(--background-subtle)] px-4 py-5 text-center text-sm text-[var(--foreground-muted)]">
          No role assignment history is available.
        </p>
      ) : (
        <div className="space-y-3">
          {assignments.map((assignment) => (
            <div
              key={assignment.publicId}
              className="space-y-2 rounded-[var(--radius-md)] border border-[var(--border-subtle)] p-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <IdentityRoleBadge
                  rolePublicId={assignment.rolePublicId}
                />

                {assignment.revokedAt ? (
                  <Badge variant="warning">
                    Revoked
                  </Badge>
                ) : (
                  <Badge variant="success">
                    Assigned
                  </Badge>
                )}
              </div>

              <div className="grid gap-2 text-xs sm:grid-cols-2">
                <div>
                  <p className="text-[var(--foreground-muted)]">
                    Assigned at
                  </p>
                  <IdentityDate
                    value={assignment.assignedAt}
                    format="datetime"
                  />
                </div>

                <div>
                  <p className="text-[var(--foreground-muted)]">
                    Revoked at
                  </p>
                  <IdentityDate
                    value={assignment.revokedAt}
                    format="datetime"
                  />
                </div>

                <div>
                  <p className="text-[var(--foreground-muted)]">
                    Expires at
                  </p>
                  <IdentityDate
                    value={assignment.expiresAt}
                    format="datetime"
                  />
                </div>

                <div>
                  <p className="text-[var(--foreground-muted)]">
                    Assigned by
                  </p>
                  <span className="break-all text-[var(--foreground)]">
                    {assignment.assignedByPublicId ?? 'System / unavailable'}
                  </span>
                </div>

                {assignment.revokedByPublicId && (
                  <div>
                    <p className="text-[var(--foreground-muted)]">
                      Revoked by
                    </p>
                    <span className="break-all text-[var(--foreground)]">
                      {assignment.revokedByPublicId}
                    </span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
