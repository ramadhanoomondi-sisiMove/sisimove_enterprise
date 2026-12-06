
'use client';

// -----------------------------------------------------------------------------
// sisiMove Admin — Recovery Control Center
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Display the Recovery control-center header.
// - Show recovery metrics and operational summaries.
// - Delegate recovery collection presentation and interactions
//   to RecoveryDirectory.
// - Maintain a consistent security control-center layout.
//
// Architecture:
// - RecoveryOverview owns overview data presentation.
// - RecoveryDirectory owns collection presentation and interactions.
// - Feature hooks own API access and server-state management.
// - Backend permissions and recovery lifecycle rules remain authoritative.
//
// Important:
// - GET /recoveries returns recovery records for the authenticated context.
// - Directory filtering and pagination are currently client-side.
// - Recovery lifecycle operations are handled through feature hooks.
// - Recovery tokens and token hashes are never exposed.
// - Backend-derived usability and expiry fields remain authoritative.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Layout
// -----------------------------------------------------------------------------

import {
  RecoveryPageContainer,
  RecoveryControlCenterHeader,
} from '@/components/admin/security/recoveries/layout';

// -----------------------------------------------------------------------------
// Overview
// -----------------------------------------------------------------------------

import {
  RecoveryOverview,
} from '@/components/admin/security/recoveries/overview';

// -----------------------------------------------------------------------------
// Directory
// -----------------------------------------------------------------------------

import {
  RecoveryDirectory,
} from '@/components/admin/security/recoveries/directory';

// =============================================================================
// Page
// =============================================================================

export default function AdminRecoveriesPage() {
  return (
    <RecoveryPageContainer className="py-6">
      <div className="space-y-6">

        {/* Control Center Header */}

        <RecoveryControlCenterHeader
          title="Recovery Management"
          description="Monitor account recovery and password reset requests, review recovery status and usability, track expiry information, and manage recovery operations across the sisiMove platform."
        />

        {/* Recovery Overview */}

        <RecoveryOverview />

        {/* Recovery Directory */}

        <RecoveryDirectory />

      </div>
    </RecoveryPageContainer>
  );
}
