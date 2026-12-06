'use client';

// -----------------------------------------------------------------------------
// sisiMove — Permission Details Layout
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Coordinate permission detail panels.
// - Present permission identification and definition.
// - Present permission lifecycle information.
// - Display backend-provided assignment eligibility.
// - Display permission audit timestamps.
//
// Architecture:
// - Each panel owns its presentation.
// - AdminPermission is the shared source of permission information.
// - Backend-derived permission attributes remain authoritative.
//
// Security:
// - Never expose internal database identifiers.
// - Public identifiers are references, not authorization credentials.
// - Role assignment operations belong to the Role Permissions module.
//
// -----------------------------------------------------------------------------

import type {
  AdminPermission,
} from '@/features/admin/access-control/permissions/models';

import {
  PermissionInformationPanel,
} from './PermissionInformationPanel';

import {
  PermissionDefinitionPanel,
} from './PermissionDefinitionPanel';

import {
  PermissionLifecyclePanel,
} from './PermissionLifecyclePanel';

import {
  PermissionAssignmentEligibilityPanel,
} from './PermissionAssignmentEligibilityPanel';

import {
  PermissionAuditInformation,
} from './PermissionAuditInformation';

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

export interface PermissionDetailsLayoutProps {
  readonly permission: AdminPermission;
  readonly className?: string;
}

// -----------------------------------------------------------------------------
// Permission Details Layout
// -----------------------------------------------------------------------------

export function PermissionDetailsLayout({
  permission,
  className,
}: PermissionDetailsLayoutProps) {
  return (
    <div className={className}>
      <div className="space-y-6">

        {/* Permission Information Panels */}

        <div className="grid min-w-0 grid-cols-1 gap-5 lg:grid-cols-2">

          {/* Permission Information */}

          <PermissionInformationPanel
            permission={permission}
          />

          {/* Permission Definition */}

          <PermissionDefinitionPanel
            permission={permission}
          />

          {/* Permission Lifecycle */}

          <PermissionLifecyclePanel
            permission={permission}
          />

          {/* Assignment Eligibility */}

          <PermissionAssignmentEligibilityPanel
            permission={permission}
          />

        </div>

        {/* Audit Information */}

        <PermissionAuditInformation
          permission={permission}
        />

      </div>
    </div>
  );
}

export default PermissionDetailsLayout;