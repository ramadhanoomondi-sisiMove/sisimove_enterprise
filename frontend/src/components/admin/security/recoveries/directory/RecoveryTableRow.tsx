
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Recovery Table Row
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Render one recovery record.
// - Reuse shared recovery presentation components.
// - Provide navigation to the recovery detail page.
// - Use the canonical recovery public ID prop for detail navigation.
// - Never expose recovery tokens or token hashes.
//
// -----------------------------------------------------------------------------

import type {
  AdminRecovery,
} from '@/features/admin/security/recoveries/models';

import {
  RecoveryDate,
  RecoveryDetailLink,
  RecoveryExpiryIndicator,
  RecoveryIdentityReference,
  RecoveryPublicId,
  RecoveryStatusBadge,
  RecoveryTypeBadge,
  RecoveryUsabilityBadge,
} from '../shared';

// =============================================================================
// Types
// =============================================================================

export interface RecoveryTableRowProps {
  readonly recovery: AdminRecovery;
}

// =============================================================================
// Recovery Table Row
// =============================================================================

export function RecoveryTableRow({
  recovery,
}: RecoveryTableRowProps) {
  return (
    <tr className="transition-colors hover:bg-[var(--background-muted)]/60">

      {/* Recovery Public ID */}

      <td className="px-4 py-3">
        <RecoveryPublicId
          publicId={recovery.publicId}
        />
      </td>

      {/* Identity Reference */}

      <td className="px-4 py-3">
        <RecoveryIdentityReference
          identityPublicId={recovery.identityPublicId}
        />
      </td>

      {/* Recovery Type */}

      <td className="px-4 py-3">
        <RecoveryTypeBadge
          type={recovery.type}
        />
      </td>

      {/* Recovery Status */}

      <td className="px-4 py-3">
        <RecoveryStatusBadge
          status={recovery.status}
        />
      </td>

      {/* Recovery Usability */}

      <td className="px-4 py-3">
        <RecoveryUsabilityBadge
          recovery={recovery}
        />
      </td>

      {/* Recovery Expiry */}

      <td className="px-4 py-3">
        <RecoveryExpiryIndicator
          recovery={recovery}
        />
      </td>

      {/* Requested Date */}

      <td className="px-4 py-3">
        <RecoveryDate
          value={recovery.requestedAt}
          format="datetime"
        />
      </td>

      {/* Detail Navigation */}

      <td className="px-4 py-3 text-right">
        <RecoveryDetailLink
          recoveryPublicId={recovery.publicId}
        />
      </td>

    </tr>
  );
}
