
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Recovery Identity Panel
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Display the recovery public identifier.
// - Display the associated identity public identifier.
// - Clearly distinguish the recovery record from its identity.
// - Reuse shared identifier presentation components.
//
// Security:
// - Public identifiers are references, not authorization credentials.
// - Never expose internal database identifiers.
//
// -----------------------------------------------------------------------------

import {
  Card,
} from '@/components/ui';

import type {
  AdminRecovery,
} from '@/features/admin/security/recoveries/models/admin-recovery.model';

import {
  RecoveryIdentityReference,
  RecoveryPublicId,
} from '../shared';

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

export interface RecoveryIdentityPanelProps {
  readonly recovery: AdminRecovery;
  readonly className?: string;
}

// -----------------------------------------------------------------------------
// Recovery Identity Panel
// -----------------------------------------------------------------------------

export function RecoveryIdentityPanel({
  recovery,
  className,
}: RecoveryIdentityPanelProps) {
  return (
    <Card
      variant="outlined"
      padding="md"
      className={className}
    >
      <div className="space-y-5">

        {/* Panel Header */}

        <div>
          <h3 className="text-sm font-semibold text-[var(--foreground)]">
            Identity information
          </h3>

          <p className="mt-1 text-sm text-[var(--foreground-muted)]">
            Identifiers connecting this recovery request to its
            associated identity.
          </p>
        </div>

        {/* Recovery Identifier */}

        <div className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
            Recovery public ID
          </p>

          <div className="rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--background-subtle)] p-3">
            <RecoveryPublicId
              publicId={recovery.publicId}
            />
          </div>
        </div>

        {/* Identity Identifier */}

        <div className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
            Identity public ID
          </p>

          <div className="rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--background-subtle)] p-3">
            <RecoveryIdentityReference
              identityPublicId={recovery.identityPublicId}
            />
          </div>
        </div>

        {/* Security Explanation */}

        <div className="rounded-[var(--radius-md)] border border-[var(--border-subtle)] p-3">
          <p className="text-xs leading-5 text-[var(--foreground-muted)]">
            These public identifiers are used to reference the
            recovery record and associated identity. They do not
            independently grant access or authorize recovery
            operations.
          </p>
        </div>

      </div>
    </Card>
  );
}
