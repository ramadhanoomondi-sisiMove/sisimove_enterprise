
'use client';

// -----------------------------------------------------------------------------
// sisiMove Admin — Disbursement Details Layout
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Compose the disbursement detail page.
// - Display identity, financial, source and destination information.
// - Display reference and transaction information.
// - Display execution attempts.
// - Display lifecycle and audit information.
// - Expose disbursement operations through the existing actions menu.
//
// Architecture:
// - Receives an already loaded disbursement aggregate.
// - Does not fetch or mutate disbursement data directly.
// - Does not determine operation eligibility.
// - Does not perform frontend role or permission checks.
// - All operation commands remain visible.
// - Backend endpoints enforce authorization and lifecycle rules.
// - Parent component coordinates operation dialogs and mutations.
// - Child panels remain presentation-focused.
// - Execution attempts are displayed as part of the disbursement aggregate.
// - Canonical route construction belongs to ADMIN_ROUTES.
// -----------------------------------------------------------------------------

import type {
  AdminDisbursement,
} from '@/features/admin/finance/disbursements';

import {
  ADMIN_ROUTES,
} from '@/foundation/routing/admin-routes';

import {
  DisbursementActionsMenu,
  type DisbursementAction,
} from '@/components/admin/finance/disbursements/operations';

import {
  DisbursementDetailHeader,
} from '../layout';

import {
  DisbursementIdentityPanel,
} from './DisbursementIdentityPanel';

import {
  DisbursementSourceAccountPanel,
} from './DisbursementSourceAccountPanel';

import {
  DisbursementDestinationPanel,
} from './DisbursementDestinationPanel';

import {
  DisbursementAmountPanel,
} from './DisbursementAmountPanel';

import {
  DisbursementReferencePanel,
} from './DisbursementReferencePanel';

import {
  DisbursementTransactionPanel,
} from './DisbursementTransactionPanel';

import {
  DisbursementAttemptsPanel,
} from '../attempts';

import {
  DisbursementLifecyclePanel,
} from './DisbursementLifecyclePanel';

import {
  DisbursementAuditInformation,
} from './DisbursementAuditInformation';

// -----------------------------------------------------------------------------
// Props
// -----------------------------------------------------------------------------

export interface DisbursementDetailsLayoutProps {
  readonly disbursement: AdminDisbursement;
  readonly onAction: (action: DisbursementAction) => void;
  readonly className?: string;
}

// -----------------------------------------------------------------------------
// Component
// -----------------------------------------------------------------------------

export function DisbursementDetailsLayout({
  disbursement,
  onAction,
  className,
}: DisbursementDetailsLayoutProps) {
  return (
    <div
      className={[
        'space-y-6',
        className,
      ].filter(Boolean).join(' ')}
    >
      {/* Disbursement Header and Operations */}

      <DisbursementDetailHeader
        disbursement={disbursement}
        backHref={ADMIN_ROUTES.FINANCE_DISBURSEMENTS}
        actions={
          <DisbursementActionsMenu
            onAction={onAction}
          />
        }
      />

      {/* Identity and Financial Summary */}

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <DisbursementIdentityPanel
          disbursement={disbursement}
        />

        <DisbursementAmountPanel
          disbursement={disbursement}
        />
      </div>

      {/* Source Account and Destination */}

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <DisbursementSourceAccountPanel
          disbursement={disbursement}
        />

        <DisbursementDestinationPanel
          disbursement={disbursement}
        />
      </div>

      {/* Reference and Transaction */}

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <DisbursementReferencePanel
          disbursement={disbursement}
        />

        <DisbursementTransactionPanel
          disbursement={disbursement}
        />
      </div>

      {/* Execution Attempts */}

      <DisbursementAttemptsPanel
        attempts={disbursement.attempts}
      />

      {/* Lifecycle and Audit Information */}

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <DisbursementLifecyclePanel
          disbursement={disbursement}
        />

        <DisbursementAuditInformation
          disbursement={disbursement}
        />
      </div>
    </div>
  );
}
