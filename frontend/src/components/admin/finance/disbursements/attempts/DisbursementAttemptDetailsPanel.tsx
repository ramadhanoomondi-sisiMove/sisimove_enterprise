'use client';

// -----------------------------------------------------------------------------
// sisiMove Admin — Disbursement Attempt Details Panel
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Compose the detailed view of one execution attempt.
// - Display provider, failure, lifecycle and timeline information.
//
// Architecture:
// - Receives an already loaded attempt.
// - Does not fetch or mutate attempt data.
// -----------------------------------------------------------------------------

import type {
  AdminDisbursementAttempt,
} from '@/features/admin/finance/disbursements/models';

import { DisbursementAttemptProviderPanel } from './DisbursementAttemptProviderPanel';
import { DisbursementAttemptFailurePanel } from './DisbursementAttemptFailurePanel';
import { DisbursementAttemptLifecyclePanel } from './DisbursementAttemptLifecyclePanel';
import { DisbursementAttemptTimeline } from './DisbursementAttemptTimeline';

export interface DisbursementAttemptDetailsPanelProps {
  readonly attempt: AdminDisbursementAttempt;
  readonly className?: string;
}

export function DisbursementAttemptDetailsPanel({
  attempt,
  className,
}: DisbursementAttemptDetailsPanelProps) {
  return (
    <div
      className={[
        'space-y-4',
        className,
      ].filter(Boolean).join(' ')}
    >
      <DisbursementAttemptProviderPanel
        attempt={attempt}
      />

      <DisbursementAttemptFailurePanel
        attempt={attempt}
      />

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <DisbursementAttemptLifecyclePanel
          attempt={attempt}
        />

        <DisbursementAttemptTimeline
          attempt={attempt}
        />
      </div>
    </div>
  );
}