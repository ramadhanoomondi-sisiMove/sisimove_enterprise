
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Recovery Token Panel
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Display whether a recovery token exists.
// - Explain the security implications of token availability.
// - Reuse the shared RecoveryTokenIndicator component.
//
// SECURITY:
// - Never expose raw recovery tokens.
// - Never expose recoveryTokenHash.
// - Never include token values in UI state or logs.
// - Use only the backend-provided hasRecoveryToken field.
//
// -----------------------------------------------------------------------------

import {
  Card,
} from '@/components/ui';

import type {
  AdminRecovery,
} from '@/features/admin/security/recoveries/models/admin-recovery.model';

import {
  RecoveryTokenIndicator,
} from '../shared';

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

export interface RecoveryTokenPanelProps {
  readonly recovery: AdminRecovery;
  readonly className?: string;
}

// -----------------------------------------------------------------------------
// Recovery Token Panel
// -----------------------------------------------------------------------------

export function RecoveryTokenPanel({
  recovery,
  className,
}: RecoveryTokenPanelProps) {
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
            Recovery token
          </h3>

          <p className="mt-1 text-sm text-[var(--foreground-muted)]">
            Token availability for this recovery request.
          </p>
        </div>

        {/* Token Availability */}

        <div className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
            Availability
          </p>

          <RecoveryTokenIndicator
            hasRecoveryToken={recovery.hasRecoveryToken}
          />
        </div>

        {/* Security Information */}

        <div className="rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--background-subtle)] p-3">
          <div className="flex items-start gap-3">

            <div className="min-w-0">
              <p className="text-sm font-medium text-[var(--foreground)]">
                Sensitive information protected
              </p>

              <p className="mt-1 text-xs leading-5 text-[var(--foreground-muted)]">
                The administrative recovery response exposes
                token availability only. The actual recovery
                token and its stored hash are never displayed
                in this panel.
              </p>
            </div>

          </div>
        </div>

      </div>
    </Card>
  );
}
