'use client';

// -----------------------------------------------------------------------------
// sisiMove Admin — Permission Control Center
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Display the Permission control-center header.
// - Show permission metrics and status distributions.
// - Delegate permission collection presentation and interactions
//   to PermissionDirectory.
// - Maintain a consistent access-control management layout.
//
// Architecture:
// - PermissionOverview owns overview data presentation.
// - PermissionDirectory owns collection presentation and interactions.
// - Feature hooks own API access and server-state management.
// - Backend permission attributes and lifecycle rules remain authoritative.
//
// Important:
// - Permissions are loaded through the permission feature hooks.
// - Directory search is client-side because GET /permissions
//   returns the complete collection.
// - Permission lifecycle operations are handled through feature hooks.
// - Assignment eligibility is supplied by the backend.
// - Role assignment operations belong to the Role Permissions module.
//
// -----------------------------------------------------------------------------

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

// =============================================================================
// Page
// =============================================================================

export default function AdminPermissionsPage() {
  return (
    <PermissionPageContainer className="py-6">
      <div className="space-y-6">

        {/* Control Center Header */}

        <PermissionControlCenterHeader
          title="Permission Management"
          description="Monitor platform permissions, review resource and action definitions, inspect lifecycle status and assignment eligibility, and manage permission records across the sisiMove platform."
        />

        {/* Permission Overview */}

        <PermissionOverview />

        {/* Permission Directory */}

        <PermissionDirectory />

      </div>
    </PermissionPageContainer>
  );
}