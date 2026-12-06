
'use client';

// -----------------------------------------------------------------------------
// sisiMove Admin — Role Permission Management Page
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Display role permission overview and directory.
// - Coordinate role permission assignment.
// - Reuse the existing RolePermissionAssignDialog.
// - Allow the dialog to display its own operation feedback.
// - Refresh role permission data through existing query invalidation.
//
// Architecture:
// - RolePermissionOverview owns overview presentation.
// - RolePermissionDirectory owns directory presentation and revocation.
// - RolePermissionAssignDialog owns assignment and operation feedback.
// - useAdminRolePermissionOperations owns mutation execution.
//
// -----------------------------------------------------------------------------

import {
  useState,
} from 'react';

// -----------------------------------------------------------------------------
// Layout
// -----------------------------------------------------------------------------

import {
  RolePermissionPageContainer,
  RolePermissionControlCenterHeader,
} from '@/components/admin/access-control/role-permissions/layout';

// -----------------------------------------------------------------------------
// Overview
// -----------------------------------------------------------------------------

import {
  RolePermissionOverview,
} from '@/components/admin/access-control/role-permissions/overview';

// -----------------------------------------------------------------------------
// Directory
// -----------------------------------------------------------------------------

import {
  RolePermissionDirectory,
} from '@/components/admin/access-control/role-permissions/directory';

// -----------------------------------------------------------------------------
// Operations
// -----------------------------------------------------------------------------

import {
  RolePermissionAssignDialog,
} from '@/components/admin/access-control/role-permissions/operations';

// =============================================================================
// Page
// =============================================================================

export default function AdminRolePermissionsPage() {
  // ---------------------------------------------------------------------------
  // Assign Permission Dialog State
  // ---------------------------------------------------------------------------

  const [isAssignDialogOpen, setIsAssignDialogOpen] =
    useState(false);

  // ---------------------------------------------------------------------------
  // Open Assign Dialog
  // ---------------------------------------------------------------------------

  function handleOpenAssignDialog(): void {
    setIsAssignDialogOpen(true);
  }

  // ---------------------------------------------------------------------------
  // Handle Dialog State
  // ---------------------------------------------------------------------------

  function handleAssignDialogOpenChange(open: boolean): void {
    setIsAssignDialogOpen(open);
  }

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <RolePermissionPageContainer className="py-6">
      <div className="space-y-6">

        {/* ----------------------------------------------------------------- */}
        {/* Page Header                                                       */}
        {/* ----------------------------------------------------------------- */}

        <RolePermissionControlCenterHeader
          title="Role Permission Management"
          description="Monitor role-to-permission assignments, review access relationships, and manage permission assignments across the sisiMove platform."
        />

        {/* ----------------------------------------------------------------- */}
        {/* Role Permission Overview                                          */}
        {/* ----------------------------------------------------------------- */}

        <RolePermissionOverview />

        {/* ----------------------------------------------------------------- */}
        {/* Role Permission Directory                                        */}
        {/* ----------------------------------------------------------------- */}

        <RolePermissionDirectory
          onAssignRolePermission={handleOpenAssignDialog}
        />

        {/* ----------------------------------------------------------------- */}
        {/* Assign Permission Dialog                                          */}
        {/* ----------------------------------------------------------------- */}

        <RolePermissionAssignDialog
          open={isAssignDialogOpen}
          onOpenChange={handleAssignDialogOpenChange}
        />

      </div>
    </RolePermissionPageContainer>
  );
}
