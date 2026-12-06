'use client';

// -----------------------------------------------------------------------------
// sisiMove — Identity Table Row
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Render one Identity record.
// - Reuse shared Identity presentation components.
// - Provide navigation to the Identity detail page.
// - Use the canonical Identity public ID for detail navigation.
// - Never expose internal database identifiers.
//
// -----------------------------------------------------------------------------

import type {
  AdminIdentity,
} from '@/features/admin/access-control/identities/models';

import {
  IdentityDate,
  IdentityDetailLink,
  IdentityEmail,
  IdentityPhoneNumber,
  IdentityPublicId,
  IdentityRoleSummary,
  IdentityStatusBadge,
} from '../shared';

// =============================================================================
// Types
// =============================================================================

export interface IdentityTableRowProps {
  readonly identity: AdminIdentity;
}

// =============================================================================
// Identity Table Row
// =============================================================================

export function IdentityTableRow({
  identity,
}: IdentityTableRowProps) {
  return (
    <tr className="transition-colors hover:bg-[var(--background-muted)]/60">

      {/* Identity Public ID */}

      <td className="px-4 py-3">
        <IdentityPublicId
          publicId={identity.publicId}
        />
      </td>

      {/* Identity Email */}

      <td className="px-4 py-3">
        <IdentityEmail
          email={identity.email}
        />
      </td>

      {/* Identity Phone Number */}

      <td className="px-4 py-3">
        <IdentityPhoneNumber
          phoneNumber={identity.phoneNumber}
        />
      </td>

      {/* Identity Status */}

      <td className="px-4 py-3">
        <IdentityStatusBadge
          status={identity.status}
        />
      </td>

      {/* Role Assignments */}

      <td className="px-4 py-3">
        <IdentityRoleSummary
          roles={identity.roles}
        />
      </td>

      {/* Created Date */}

      <td className="px-4 py-3">
        <IdentityDate
          value={identity.createdAt}
          format="datetime"
        />
      </td>

      {/* Detail Navigation */}

      <td className="px-4 py-3 text-right">
        <IdentityDetailLink
          identityPublicId={identity.publicId}
        />
      </td>

    </tr>
  );
}