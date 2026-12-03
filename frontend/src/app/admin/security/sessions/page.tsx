
'use client';

// -----------------------------------------------------------------------------
// sisiMove Admin — Session Control Center
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Display the Session control-center header.
// - Show session security metrics and operational summaries.
// - Delegate session collection presentation and interactions
//   to SessionDirectory.
// - Maintain a consistent security control-center layout.
//
// Architecture:
// - SessionOverview owns overview data presentation.
// - SessionDirectory owns collection presentation and interactions.
// - Feature hooks own API access and server-state management.
// - Backend permissions and session lifecycle rules remain authoritative.
//
// Important:
// - The backend exposes GET /sessions for session directory records.
// - Directory filtering and pagination are currently client-side.
// - Session operations are performed through the feature hooks.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Layout
// -----------------------------------------------------------------------------

import {
  SessionPageContainer,
  SessionControlCenterHeader,
} from '@/components/admin/security/sessions/layout';

// -----------------------------------------------------------------------------
// Overview
// -----------------------------------------------------------------------------

import {
  SessionOverview,
} from '@/components/admin/security/sessions/overview';

// -----------------------------------------------------------------------------
// Directory
// -----------------------------------------------------------------------------

import {
  SessionDirectory,
} from '@/components/admin/security/sessions/directory';

// =============================================================================
// Page
// =============================================================================

export default function AdminSessionsPage() {
  return (
    <SessionPageContainer className="py-6">
      <div className="space-y-6">
        {/* Control Center Header */}
        <SessionControlCenterHeader
          title="Session Management"
          description="Monitor authenticated sessions, review device and location activity, track session expiry, and manage session security across the sisiMove platform."
        />

        {/* Session Overview */}
        <SessionOverview />

        {/* Session Directory */}
        <SessionDirectory />
      </div>
    </SessionPageContainer>
  );
}
