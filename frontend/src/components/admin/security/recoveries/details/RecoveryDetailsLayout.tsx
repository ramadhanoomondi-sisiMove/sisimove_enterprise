
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Recovery Details Layout
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Coordinate the recovery detail panels.
// - Present identity, recovery information and lifecycle details.
// - Present backend-derived recovery usability information.
// - Display token availability without exposing sensitive token data.
// - Display recovery audit timestamps.
//
// Architecture:
// - Each panel owns its own presentation.
// - AdminRecovery is the shared source of recovery information.
// - Backend-derived lifecycle and usability fields remain authoritative.
//
// Security:
// - Never expose recoveryTokenHash.
// - Never expose raw recovery tokens.
// - Public identifiers are references, not authorization credentials.
//
// -----------------------------------------------------------------------------

import type {
  AdminRecovery,
} from '@/features/admin/security/recoveries/models/admin-recovery.model';

import {
  RecoveryIdentityPanel,
} from './RecoveryIdentityPanel';

import {
  RecoveryInformationPanel,
} from './RecoveryInformationPanel';

import {
  RecoveryLifecyclePanel,
} from './RecoveryLifecyclePanel';

import {
  RecoveryUsabilityPanel,
} from './RecoveryUsabilityPanel';

import {
  RecoveryTokenPanel,
} from './RecoveryTokenPanel';

import {
  RecoveryAuditInformation,
} from './RecoveryAuditInformation';

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

export interface RecoveryDetailsLayoutProps {
  readonly recovery: AdminRecovery;
  readonly className?: string;
}

// -----------------------------------------------------------------------------
// Recovery Details Layout
// -----------------------------------------------------------------------------

export function RecoveryDetailsLayout({
  recovery,
  className,
}: RecoveryDetailsLayoutProps) {
  return (
    <div className={className}>
      <div className="space-y-6">

        {/* Recovery Information Panels */}

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">

          {/* Identity */}

          <RecoveryIdentityPanel
            recovery={recovery}
          />

          {/* Recovery Information */}

          <RecoveryInformationPanel
            recovery={recovery}
          />

          {/* Lifecycle */}

          <RecoveryLifecyclePanel
            recovery={recovery}
          />

          {/* Usability */}

          <RecoveryUsabilityPanel
            recovery={recovery}
          />

          {/* Token Availability */}

          <RecoveryTokenPanel
            recovery={recovery}
          />

        </div>

        {/* Audit Information */}

        <RecoveryAuditInformation
          recovery={recovery}
        />

      </div>
    </div>
  );
}
