
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Recovery Information Panel
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Display the recovery type.
// - Display when the recovery was requested.
// - Display the configured expiry date.
// - Present the core recovery request information.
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
  RecoveryTypeBadge,
} from '../shared';

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

export interface RecoveryInformationPanelProps {
  readonly recovery: AdminRecovery;
  readonly className?: string;
}

// -----------------------------------------------------------------------------
// Recovery Information Panel
// -----------------------------------------------------------------------------

export function RecoveryInformationPanel({
  recovery,
  className,
}: RecoveryInformationPanelProps) {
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
            Recovery information
          </h3>

          <p className="mt-1 text-sm text-[var(--foreground-muted)]">
            Core details about this recovery request.
          </p>
        </div>

        {/* Recovery Type */}

        <div className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
            Recovery type
          </p>

          <RecoveryTypeBadge
            type={recovery.type}
          />
        </div>

        {/* Request Date */}

        <div className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
            Requested at
          </p>

          <RecoveryDate
            value={recovery.requestedAt}
            format="datetime"
          />
        </div>

        {/* Configured Expiry Date */}

        <div className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
            Configured expiry
          </p>

          <RecoveryDate
            value={recovery.expiresAt}
            format="datetime"
          />
        </div>

        {/* Information Note */}

        <div className="rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--background-subtle)] p-3">
          <p className="text-xs leading-5 text-[var(--foreground-muted)]">
            The configured expiry is the original expiry timestamp
            associated with this recovery request. Expiry evaluation
            is determined by the backend.
          </p>
        </div>

      </div>
    </Card>
  );
}
