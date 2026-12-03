
'use client';

// -----------------------------------------------------------------------------
// sisiMove Admin — Authentication Table Row
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Present one Authentication record in the directory.
// - Display authentication identity and lifecycle information.
// - Reuse shared Authentication presentation components.
// - Expose supported administrative Authentication operations.
// - Delegate Authentication and Identity navigation to the parent directory.
//
// Architecture:
// - Presentation and operation composition only.
// - No direct API requests.
// - AuthenticationActionsMenu owns operation interactions.
// - Route construction remains outside this component.
// - Backend remains authoritative for lifecycle and authorization rules.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Models
// -----------------------------------------------------------------------------

import type {
  AdminAuthentication,
} from '@/features/admin/security/authentications/models';

// -----------------------------------------------------------------------------
// Shared Components
// -----------------------------------------------------------------------------

import {
  AuthenticationStatusBadge,
} from '../shared/AuthenticationStatusBadge';

import {
  AuthenticationIdentityLink,
} from '../shared/AuthenticationIdentityLink';

import {
  AuthenticationDate,
} from '../shared/AuthenticationDate';

import {
  AuthenticationFailureCount,
} from '../shared/AuthenticationFailureCount';

import {
  AuthenticationLockStatus,
} from '../shared/AuthenticationLockStatus';

import {
  AuthenticationPasswordVersion,
} from '../shared/AuthenticationPasswordVersion';

// -----------------------------------------------------------------------------
// Operations
// -----------------------------------------------------------------------------

import {
  AuthenticationActionsMenu,
} from '../operations/AuthenticationActionsMenu';

// =============================================================================
// Types
// =============================================================================

export interface AuthenticationTableRowProps {
  readonly authentication: AdminAuthentication;

  /**
   * Canonical Authentication detail destination.
   * Resolved by the consuming directory.
   */
  readonly detailHref: string;

  /**
   * Canonical Identity detail destination.
   * Resolved by the consuming directory.
   */
  readonly getIdentityHref: (identityPublicId: string) => string;
}

// =============================================================================
// Component
// =============================================================================

export function AuthenticationTableRow({
  authentication,
  detailHref,
  getIdentityHref,
}: AuthenticationTableRowProps) {
  return (
    <tr className="transition-colors hover:bg-muted/30">

      {/* ----------------------------------------------------------------- */}
      {/* Authentication Identity                                          */}
      {/* ----------------------------------------------------------------- */}

      <td className="px-4 py-3">
        <div className="font-medium text-foreground">
          <a
            href={detailHref}
            className="break-all transition-colors hover:text-primary hover:underline"
          >
            {authentication.publicId}
          </a>
        </div>

        <div className="mt-1">
          <AuthenticationPasswordVersion
            version={authentication.passwordVersion}
          />
        </div>
      </td>

      {/* ----------------------------------------------------------------- */}
      {/* Associated Identity                                               */}
      {/* ----------------------------------------------------------------- */}

      <td className="px-4 py-3">
        <AuthenticationIdentityLink
          identityPublicId={authentication.identityPublicId}
          href={getIdentityHref(authentication.identityPublicId)}
        />
      </td>

      {/* ----------------------------------------------------------------- */}
      {/* Authentication Status                                             */}
      {/* ----------------------------------------------------------------- */}

      <td className="px-4 py-3">
        <AuthenticationStatusBadge
          status={authentication.status}
        />
      </td>

      {/* ----------------------------------------------------------------- */}
      {/* Failed Authentication Attempts                                    */}
      {/* ----------------------------------------------------------------- */}

      <td className="px-4 py-3">
        <AuthenticationFailureCount
          count={authentication.failedAuthenticationCount}
        />
      </td>

      {/* ----------------------------------------------------------------- */}
      {/* Lock Information                                                  */}
      {/* ----------------------------------------------------------------- */}

      <td className="px-4 py-3">
        <AuthenticationLockStatus
          status={authentication.status}
          lockReason={authentication.lockReason}
          lockedUntil={authentication.lockedUntil}
        />
      </td>

      {/* ----------------------------------------------------------------- */}
      {/* Password Security State                                           */}
      {/* ----------------------------------------------------------------- */}

      <td className="px-4 py-3">
        {authentication.passwordMustChange ? (
          <span className="text-sm font-medium text-amber-700">
            Change required
          </span>
        ) : (
          <span className="text-sm text-muted-foreground">
            Current
          </span>
        )}
      </td>

      {/* ----------------------------------------------------------------- */}
      {/* Creation Date                                                     */}
      {/* ----------------------------------------------------------------- */}

      <td className="px-4 py-3 text-muted-foreground">
        <AuthenticationDate
          value={authentication.createdAt}
          format="date"
        />
      </td>

      {/* ----------------------------------------------------------------- */}
      {/* Administrative Actions                                            */}
      {/* ----------------------------------------------------------------- */}

      <td className="px-4 py-3 text-right">
        <div className="flex justify-end">
          <AuthenticationActionsMenu
            authentication={authentication}
          />
        </div>
      </td>

    </tr>
  );
}

export default AuthenticationTableRow;
