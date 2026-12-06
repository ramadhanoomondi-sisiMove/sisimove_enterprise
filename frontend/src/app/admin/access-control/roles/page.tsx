'use client';

// -----------------------------------------------------------------------------
// sisiMove Admin — Role Management Page
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Display role overview and directory.
// - Coordinate role creation.
// - Reuse the existing RoleCreateDialog.
// - Allow the dialog to display its own success feedback.
// - Refresh role data through existing query invalidation.
//
// Architecture:
// - RoleOverview owns overview presentation.
// - RoleDirectory owns directory presentation.
// - RoleCreateDialog owns role creation and operation feedback.
// - useAdminRoleOperations owns mutation execution.
//
// -----------------------------------------------------------------------------

import {
  useState,
} from 'react';

// -----------------------------------------------------------------------------
// Layout
// -----------------------------------------------------------------------------

import {
  RolePageContainer,
  RoleControlCenterHeader,
} from '@/components/admin/access-control/roles/layout';

// -----------------------------------------------------------------------------
// Overview
// -----------------------------------------------------------------------------

import {
  RoleOverview,
} from '@/components/admin/access-control/roles/overview/RoleOverview';

// -----------------------------------------------------------------------------
// Directory
// -----------------------------------------------------------------------------

import {
  RoleDirectory,
} from '@/components/admin/access-control/roles/directory';

// -----------------------------------------------------------------------------
// Operations
// -----------------------------------------------------------------------------

import {
  RoleCreateDialog,
} from '@/components/admin/access-control/roles/operations';

// =============================================================================
// Page
// =============================================================================

export default function AdminRolesPage() {
  // ---------------------------------------------------------------------------
  // Create Role Dialog State
  // ---------------------------------------------------------------------------

  const [isCreateDialogOpen, setIsCreateDialogOpen] =
    useState(false);

  // ---------------------------------------------------------------------------
  // Open Create Dialog
  // ---------------------------------------------------------------------------

  function handleOpenCreateDialog(): void {
    setIsCreateDialogOpen(true);
  }

  // ---------------------------------------------------------------------------
  // Handle Dialog State
  // ---------------------------------------------------------------------------

  function handleCreateDialogOpenChange(open: boolean): void {
    setIsCreateDialogOpen(open);
  }

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <RolePageContainer className="py-6">
      <div className="space-y-6">

        {/* ----------------------------------------------------------------- */}
        {/* Page Header                                                       */}
        {/* ----------------------------------------------------------------- */}

        <RoleControlCenterHeader
          title="Role Management"
          description="Monitor platform roles, review role definitions and display order, inspect lifecycle status and assignment eligibility, and manage role records across the sisiMove platform."
        />

        {/* ----------------------------------------------------------------- */}
        {/* Role Overview                                                     */}
        {/* ----------------------------------------------------------------- */}

        <RoleOverview />

        {/* ----------------------------------------------------------------- */}
        {/* Role Directory                                                    */}
        {/* ----------------------------------------------------------------- */}

        <RoleDirectory
          onCreateRole={handleOpenCreateDialog}
        />

        {/* ----------------------------------------------------------------- */}
        {/* Create Role Dialog                                                */}
        {/* ----------------------------------------------------------------- */}

        <RoleCreateDialog
          open={isCreateDialogOpen}
          onOpenChange={handleCreateDialogOpenChange}
        />

      </div>
    </RolePageContainer>
  );
}