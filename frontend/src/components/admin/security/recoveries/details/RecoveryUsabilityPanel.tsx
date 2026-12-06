
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Recovery Usability Panel
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Display backend-derived recovery usability.
// - Display the backend expiry evaluation.
// - Explain the distinction between lifecycle status and usability.
// - Avoid independently determining recovery eligibility.
//
// IMPORTANT:
// Backend-provided isUsable, isNotUsable and isExpired are authoritative.
// The frontend must not replace these values with locally inferred rules.
//
// -----------------------------------------------------------------------------

import {
  Card,
} from '@/components/ui';

import type {
  AdminRecovery,
} from '@/features/admin/security/recoveries/models/admin-recovery.model';

import {
  RecoveryExpiryIndicator,
  RecoveryUsabilityBadge,
} from '../shared';

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

export interface RecoveryUsabilityPanelProps {
  readonly recovery: AdminRecovery;
  readonly className?: string;
}

// -----------------------------------------------------------------------------
// Recovery Usability Panel
// -----------------------------------------------------------------------------

export function RecoveryUsabilityPanel({
  recovery,
  className,
}: RecoveryUsabilityPanelProps) {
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
            Recovery usability
          </h3>

          <p className="mt-1 text-sm text-[var(--foreground-muted)]">
            Backend-reported usability and expiry evaluation.
          </p>
        </div>

        {/* Usability State */}

        <div className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
            Usability status
          </p>

          <RecoveryUsabilityBadge
            recovery={recovery}
          />
        </div>

        {/* Expiry State */}

        <div className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
            Expiry evaluation
          </p>

          <RecoveryExpiryIndicator
            recovery={recovery}
          />
        </div>

        {/* Backend Information */}

        <div className="rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--background-subtle)] p-3">
          <p className="text-sm font-medium text-[var(--foreground)]">
            Backend authority
          </p>

          <p className="mt-1 text-xs leading-5 text-[var(--foreground-muted)]">
            Recovery usability is determined by the backend.
            The frontend displays the supplied evaluation and
            does not independently authorize recovery operations.
          </p>
        </div>

      </div>
    </Card>
  );
}
