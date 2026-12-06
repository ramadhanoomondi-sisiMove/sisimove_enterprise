
'use client';

import {
  useState,
} from 'react';

import type {
  AdminIdentity,
} from '@/features/admin/access-control/identities/models/admin-identity.model';

import {
  Card,
  Badge,
  Button,
} from '@/components/ui';

import {
  IdentityDate,
  IdentityRoleBadge,
} from '../shared';

import {
  IdentityRevokeRoleDialog,
} from '../operations';

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

export interface IdentityRoleAssignmentsPanelProps {
  readonly identity: AdminIdentity;
}

// -----------------------------------------------------------------------------
// Identity Role Assignments Panel
// -----------------------------------------------------------------------------

export function IdentityRoleAssignmentsPanel({
  identity,
}: IdentityRoleAssignmentsPanelProps) {
  // ---------------------------------------------------------------------------
  // Selected Role Assignment
  // ---------------------------------------------------------------------------

  const [selectedRole, setSelectedRole] = useState<{
    readonly rolePublicId: string;
    readonly roleLabel: string;
  } | null>(null);

  // ---------------------------------------------------------------------------
  // Role Assignments
  // ---------------------------------------------------------------------------

  const activeAssignments = identity.roles.filter(
    (assignment) => !assignment.revokedAt,
  );

  // ---------------------------------------------------------------------------
  // Dialog State
  // ---------------------------------------------------------------------------

  function handleRevokeDialogOpenChange(open: boolean): void {
    if (!open) {
      setSelectedRole(null);
    }
  }

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <>
      <Card className="space-y-4 p-5">

        {/* Header */}

        <div className="flex items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-semibold text-[var(--foreground)]">
              Role Assignments
            </h3>

            <p className="mt-1 text-sm text-[var(--foreground-muted)]">
              Roles currently associated with this identity.
            </p>
          </div>

          <Badge variant="default">
            {activeAssignments.length} active
          </Badge>
        </div>

        {/* Empty State */}

        {activeAssignments.length === 0 ? (
          <p className="rounded-[var(--radius-md)] bg-[var(--background-subtle)] px-4 py-5 text-center text-sm text-[var(--foreground-muted)]">
            No active role assignments.
          </p>
        ) : (

          /* Role Assignment Records */

          <div className="space-y-3">
            {activeAssignments.map((assignment) => (
              <div
                key={assignment.publicId}
                className="flex flex-col gap-3 rounded-[var(--radius-md)] border border-[var(--border-subtle)] p-3 sm:flex-row sm:items-center sm:justify-between"
              >
                {/* Role Information */}

                <div className="min-w-0 space-y-1">
                  <IdentityRoleBadge
                    rolePublicId={assignment.rolePublicId}
                  />

                  <p className="text-xs text-[var(--foreground-muted)]">
                    Assigned{' '}
                    <IdentityDate
                      value={assignment.assignedAt}
                      format="datetime"
                    />
                  </p>

                  <p className="break-all text-xs text-[var(--foreground-muted)]">
                    Assignment ID: {assignment.publicId}
                  </p>
                </div>

                {/* Expiry and Actions */}

                <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
                  <div className="text-xs text-[var(--foreground-muted)]">
                    <span className="font-medium">
                      Expires:{' '}
                    </span>

                    <IdentityDate
                      value={assignment.expiresAt}
                      format="datetime"
                    />
                  </div>

                  <Button
                    type="button"
                    size="sm"
                    variant="danger"
                    onClick={() => {
                      setSelectedRole({
                        rolePublicId: assignment.rolePublicId,
                        roleLabel: assignment.rolePublicId,
                      });
                    }}
                  >
                    Revoke role
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}

      </Card>

      {/* Revoke Role Dialog */}

      {selectedRole && (
        <IdentityRevokeRoleDialog
          open={true}
          onOpenChange={handleRevokeDialogOpenChange}
          identityPublicId={identity.publicId}
          rolePublicId={selectedRole.rolePublicId}
          roleLabel={selectedRole.roleLabel}
        />
      )}
    </>
  );
}
