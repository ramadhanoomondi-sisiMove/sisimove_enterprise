
// 'use client' is not required here because the page only composes
// client components that manage their own state and data fetching.

// -----------------------------------------------------------------------------
// sisiMove Admin — OTP Challenge Control Center
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Display the OTP Challenge control-center header.
// - Show OTP Challenge security metrics and operational summaries.
// - Delegate OTP Challenge collection presentation and interactions
//   to OtpChallengeDirectory.
// - Maintain a consistent security control-center layout.
//
// Architecture:
// - OtpChallengeOverview owns overview data presentation.
// - OtpChallengeDirectory owns collection presentation and interactions.
// - Feature hooks own API access and server-state management.
// - Backend permissions and OTP lifecycle rules remain authoritative.
//
// Important:
// - GET /otp-challenges/active returns active OTP Challenges.
// - GET /otp-challenges/:publicId retrieves an individual challenge.
// - The backend does not expose a global historical collection endpoint.
// - Directory filtering, sorting and pagination are client-side.
// - OTP Challenge administration is inspection-only.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Layout
// -----------------------------------------------------------------------------

import {
  OtpChallengePageContainer,
  OtpChallengeControlCenterHeader,
} from '@/components/admin/security/otp-challenges/layout';

// -----------------------------------------------------------------------------
// Overview
// -----------------------------------------------------------------------------

import {
  OtpChallengeOverview,
} from '@/components/admin/security/otp-challenges/overview/OtpChallengeOverview';

// -----------------------------------------------------------------------------
// Directory
// -----------------------------------------------------------------------------

import {
  OtpChallengeDirectory,
} from '@/components/admin/security/otp-challenges/directory';

// =============================================================================
// Page
// =============================================================================

export default function AdminOtpChallengesPage() {
  return (
    <OtpChallengePageContainer className="py-6">
      <div className="space-y-6">
        {/* Control Center Header */}
        <OtpChallengeControlCenterHeader
          title="OTP Challenge Management"
          description="Monitor active OTP challenges, review verification attempts and expiration status, inspect challenge purposes, and track OTP verification activity across the sisiMove platform."
        />

        {/* OTP Challenge Overview */}
        <OtpChallengeOverview />

        {/* OTP Challenge Directory */}
        <OtpChallengeDirectory />
      </div>
    </OtpChallengePageContainer>
  );
}
