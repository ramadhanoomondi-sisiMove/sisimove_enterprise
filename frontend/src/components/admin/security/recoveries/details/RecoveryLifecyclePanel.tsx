
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Recovery Lifecycle Panel
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Display the current recovery status.
// - Display the recovery request timestamp.
// - Display completion and cancellation timestamps when available.
// - Display backend-derived expiry information.
// - Preserve backend lifecycle authority.
//
// IMPORTANT:
// - Do not infer lifecycle transitions in the frontend.
// - Do not treat expiresAt alone as proof that a recovery is expired.
// - Backend-derived status and isExpired remain authoritative.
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
  RecoveryExpiryIndicator,
  RecoveryStatusBadge,
} from '../shared';

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

export interface RecoveryLifecyclePanelProps {
  readonly recovery: AdminRecovery;
  readonly className?: string;
}

// -----------------------------------------------------------------------------
// Recovery Lifecycle Panel
// -----------------------------------------------------------------------------

export function RecoveryLifecyclePanel({
  recovery,
  className,
}: RecoveryLifecyclePanelProps) {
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
            Recovery lifecycle
          </h3>

          <p className="mt-1 text-sm text-[var(--foreground-muted)]">
            Current state and recorded lifecycle transitions.
          </p>
        </div>

        {/* Current Status */}

        <div className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
            Current status
          </p>

          <RecoveryStatusBadge
            status={recovery.status}
            size="md"
          />
        </div>

        {/* Requested At */}

        <div className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
            Requested at
          </p>

          <RecoveryDate
            value={recovery.requestedAt}
            format="datetime"
          />
        </div>

        {/* Expiry Evaluation */}

        <div className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
            Expiry evaluation
          </p>

          <RecoveryExpiryIndicator
            recovery={recovery}
          />
        </div>

        {/* Completed At */}

        {recovery.completedAt && (
          <div className="space-y-2">
            <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
              Completed at
            </p>

            <RecoveryDate
              value={recovery.completedAt}
              format="datetime"
            />
          </div>
        )}

        {/* Cancelled At */}

        {recovery.cancelledAt && (
          <div className="space-y-2">
            <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
              Cancelled at
            </p>

            <RecoveryDate
              value={recovery.cancelledAt}
              format="datetime"
            />
          </div>
        )}

      </div>
    </Card>
  );
}
