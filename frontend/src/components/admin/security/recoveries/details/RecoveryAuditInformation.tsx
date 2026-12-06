
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Recovery Audit Information
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Display when the recovery record was created.
// - Display when the recovery record was last updated.
// - Provide basic record audit information.
// - Reuse shared date formatting.
//
// IMPORTANT:
// These timestamps describe the recovery record's persistence history.
// They are not substitutes for lifecycle transition timestamps.
//
// -----------------------------------------------------------------------------

import {
  Card,
} from '@/components/ui';

import type {
  AdminRecovery,
} from '@/features/admin/security/recoveries/models/admin-recovery.model';

import {
  RecoveryDate,
} from '../shared';

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

export interface RecoveryAuditInformationProps {
  readonly recovery: AdminRecovery;
  readonly className?: string;
}

// -----------------------------------------------------------------------------
// Recovery Audit Information
// -----------------------------------------------------------------------------

export function RecoveryAuditInformation({
  recovery,
  className,
}: RecoveryAuditInformationProps) {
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
            Audit information
          </h3>

          <p className="mt-1 text-sm text-[var(--foreground-muted)]">
            Record creation and modification history.
          </p>
        </div>

        {/* Audit Timestamps */}

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

          {/* Created At */}

          <div className="space-y-2">
            <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
              Created at
            </p>

            <RecoveryDate
              value={recovery.createdAt}
              format="datetime"
            />
          </div>

          {/* Updated At */}

          <div className="space-y-2">
            <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
              Last updated
            </p>

            <RecoveryDate
              value={recovery.updatedAt}
              format="datetime"
            />
          </div>

        </div>

      </div>
    </Card>
  );
}
