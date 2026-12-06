
'use client';

// -----------------------------------------------------------------------------
// sisiMove Admin — Identity Control Center
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Display the Identity control-center header.
// - Show identity metrics and lifecycle summaries.
// - Delegate identity collection presentation and interactions
//   to IdentityDirectory.
// - Maintain a consistent access-control management layout.
//
// Architecture:
// - IdentityOverview owns overview data presentation.
// - IdentityDirectory owns collection presentation and interactions.
// - Feature hooks own API access and server-state management.
// - Backend permissions and identity lifecycle rules remain authoritative.
//
// Important:
// - Identity directory data is loaded through the identity feature hooks.
// - Directory filtering and pagination are server-side.
// - Identity lifecycle operations are handled through feature hooks.
// - Identity roles represent role assignments, not Role aggregate records.
// - Identity status and lifecycle timestamps remain backend-authoritative.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Layout
// -----------------------------------------------------------------------------

import {
  IdentityPageContainer,
  IdentityControlCenterHeader,
} from '@/components/admin/access-control/identities/layout';

// -----------------------------------------------------------------------------
// Overview
// -----------------------------------------------------------------------------

import {
  IdentityOverview,
} from '@/components/admin/access-control/identities/overview';

// -----------------------------------------------------------------------------
// Directory
// -----------------------------------------------------------------------------

import {
  IdentityDirectory,
} from '@/components/admin/access-control/identities/directory';

// =============================================================================
// Page
// =============================================================================

export default function AdminIdentitiesPage() {
  return (
    <IdentityPageContainer className="py-6">
      <div className="space-y-6">

        {/* Control Center Header */}

        <IdentityControlCenterHeader
          title="Identity Management"
          description="Monitor platform identities, review account status and lifecycle activity, inspect contact information and role assignments, and manage identity records across the sisiMove platform."
        />

        {/* Identity Overview */}

        <IdentityOverview />

        {/* Identity Directory */}

        <IdentityDirectory />

      </div>
    </IdentityPageContainer>
  );
}
