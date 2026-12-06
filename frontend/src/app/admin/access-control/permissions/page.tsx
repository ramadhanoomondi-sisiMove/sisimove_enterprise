
'use client';

// -----------------------------------------------------------------------------
// sisiMove Admin — Permission Management Page
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Display permission overview and directory.
// - Coordinate permission creation.
// - Reuse the existing PermissionCreateDialog.
// - Allow the dialog to display its own success feedback.
// - Refresh permission data through existing query invalidation.
//
// Architecture:
// - PermissionOverview owns overview presentation.
// - PermissionDirectory owns directory presentation.
// - PermissionCreateDialog owns permission creation and operation feedback.
// - useAdminPermissionOperations owns mutation execution.
//
// -----------------------------------------------------------------------------

import {
  useState,
} from 'react';

// -----------------------------------------------------------------------------
// Layout
// -----------------------------------------------------------------------------

import {
  PermissionPageContainer,
  PermissionControlCenterHeader,
} from '@/components/admin/access-control/permissions/layout';

// -----------------------------------------------------------------------------
// Overview
// -----------------------------------------------------------------------------

import {
  PermissionOverview,
} from '@/components/admin/access-control/permissions/overview';

// -----------------------------------------------------------------------------
// Directory
// -----------------------------------------------------------------------------

import {
  PermissionDirectory,
} from '@/components/admin/access-control/permissions/directory';

// -----------------------------------------------------------------------------
// Operations
// -----------------------------------------------------------------------------

import {
  PermissionCreateDialog,
} from '@/components/admin/access-control/permissions/operations';

// =============================================================================
// Page
// =============================================================================

export default function AdminPermissionsPage() {
  // ---------------------------------------------------------------------------
  // Create Permission Dialog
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
  // Close Create Dialog
  // ---------------------------------------------------------------------------

  function handleCloseCreateDialog(): void {
    setIsCreateDialogOpen(false);
  }

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <PermissionPageContainer className="py-6">
      <div className="space-y-6">

        {/* ----------------------------------------------------------------- */}
        {/* Page Header                                                       */}
        {/* ----------------------------------------------------------------- */}

        <PermissionControlCenterHeader
          title="Permission Management"
          description="Monitor platform permissions, review resource and action definitions, inspect lifecycle status and assignment eligibility, and manage permission records across the sisiMove platform."
        />

        {/* ----------------------------------------------------------------- */}
        {/* Permission Overview                                               */}
        {/* ----------------------------------------------------------------- */}

        <PermissionOverview />

        {/* ----------------------------------------------------------------- */}
        {/* Permission Directory                                              */}
        {/* ----------------------------------------------------------------- */}

        <PermissionDirectory
          onCreatePermission={handleOpenCreateDialog}
        />

        {/* ----------------------------------------------------------------- */}
        {/* Create Permission Dialog                                          */}
        {/* ----------------------------------------------------------------- */}

        <PermissionCreateDialog
          open={isCreateDialogOpen}
          onClose={handleCloseCreateDialog}
        />

      </div>
    </PermissionPageContainer>
  );
}
