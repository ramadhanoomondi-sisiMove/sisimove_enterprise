
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Identity Details Layout
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Coordinate the identity detail panels.
// - Present identity information and contact details.
// - Present identity lifecycle information.
// - Display authorization and role assignment information.
// - Display role assignment history.
// - Display identity audit timestamps.
//
// Architecture:
// - Each panel owns its own presentation.
// - AdminIdentity is the shared source of identity information.
// - Backend-derived identity status and lifecycle timestamps remain authoritative.
//
// Security:
// - Never expose internal database identifiers.
// - Public identifiers are references, not authorization credentials.
// - Role assignments are displayed using their identity assignment records.
//
// -----------------------------------------------------------------------------

import type {
  AdminIdentity,
} from '@/features/admin/access-control/identities/models/admin-identity.model';

import {
  IdentityInformationPanel,
} from './IdentityInformationPanel';

import {
  IdentityContactPanel,
} from './IdentityContactPanel';

import {
  IdentityLifecyclePanel,
} from './IdentityLifecyclePanel';

import {
  IdentityAuthorizationPanel,
} from './IdentityAuthorizationPanel';

import {
  IdentityRoleAssignmentsPanel,
} from './IdentityRoleAssignmentsPanel';

import {
  IdentityAssignmentHistoryPanel,
} from './IdentityAssignmentHistoryPanel';

import {
  IdentityAuditInformation,
} from './IdentityAuditInformation';

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

export interface IdentityDetailsLayoutProps {
  readonly identity: AdminIdentity;
  readonly className?: string;
}

// -----------------------------------------------------------------------------
// Identity Details Layout
// -----------------------------------------------------------------------------

export function IdentityDetailsLayout({
  identity,
  className,
}: IdentityDetailsLayoutProps) {
  return (
    <div className={className}>
      <div className="space-y-6">

        {/* Identity Information Panels */}

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">

          {/* Identity Information */}

          <IdentityInformationPanel
            identity={identity}
          />

          {/* Contact Information */}

          <IdentityContactPanel
            identity={identity}
          />

          {/* Lifecycle */}

          <IdentityLifecyclePanel
            identity={identity}
          />

          {/* Authorization */}

          <IdentityAuthorizationPanel
            identity={identity}
          />

          {/* Role Assignments */}

          <IdentityRoleAssignmentsPanel
            identity={identity}
          />

          {/* Assignment History */}

          <IdentityAssignmentHistoryPanel
            identity={identity}
          />

        </div>

        {/* Audit Information */}

        <IdentityAuditInformation
          identity={identity}
        />

      </div>
    </div>
  );
}
