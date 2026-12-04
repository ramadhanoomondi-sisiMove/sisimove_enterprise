
'use client';

// -----------------------------------------------------------------------------
// sisiMove Admin — OTP Challenge Details Page
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Retrieve an OTP Challenge by its public ID.
// - Display OTP Challenge details and lifecycle information.
// - Display loading and query error feedback.
// - Reuse existing OTP Challenge detail components and hooks.
//
// Architecture:
// - useAdminOtpChallenge owns detail retrieval.
// - OtpChallengeDetailsLayout owns details presentation.
// - Shared components provide consistent loading and feedback.
//
// Important:
// - OTP Challenge public IDs are references, not authorization credentials.
// - OTP secrets and destinations are not exposed.
// - This page is read-only.
// - Backend permissions and lifecycle rules remain authoritative.
//
// -----------------------------------------------------------------------------

import { useParams } from 'next/navigation';

// -----------------------------------------------------------------------------
// UI
// -----------------------------------------------------------------------------

import {
  Button,
} from '@/components/ui';

// -----------------------------------------------------------------------------
// Hooks
// -----------------------------------------------------------------------------

import {
  useAdminOtpChallenge,
} from '@/features/admin/security/otp-challenges/hooks/useAdminOtpChallenge';

// -----------------------------------------------------------------------------
// Layout
// -----------------------------------------------------------------------------

import {
  OtpChallengePageContainer,
  OtpChallengeDetailHeader,
} from '@/components/admin/security/otp-challenges/layout';

// -----------------------------------------------------------------------------
// Details
// -----------------------------------------------------------------------------

import {
  OtpChallengeDetailsLayout,
} from '@/components/admin/security/otp-challenges/details';

// -----------------------------------------------------------------------------
// Shared
// -----------------------------------------------------------------------------

import {
  OtpChallengeLoadingState,
} from '@/components/admin/security/otp-challenges/shared';

// -----------------------------------------------------------------------------
// Feedback
// -----------------------------------------------------------------------------

import {
  OtpChallengeInlineAlert,
} from '@/components/admin/security/otp-challenges/feedback';

// =============================================================================
// Helpers
// =============================================================================

function getErrorMessage(error: unknown): string {
  if (error instanceof Error && error.message.trim()) {
    return error.message;
  }

  return 'The OTP challenge information could not be loaded. Please try again.';
}

// =============================================================================
// Page
// =============================================================================

export default function AdminOtpChallengeDetailsPage() {
  const params = useParams<{ publicId: string }>();

  const publicId = params.publicId;

  // ---------------------------------------------------------------------------
  // OTP Challenge query
  // ---------------------------------------------------------------------------

  const {
    challenge,
    isLoading,
    isError,
    error,
    refetch,
  } = useAdminOtpChallenge(publicId);

  // ---------------------------------------------------------------------------
  // Loading
  // ---------------------------------------------------------------------------

  if (isLoading) {
    return (
      <OtpChallengePageContainer className="py-6">
        <div className="space-y-6">
          <OtpChallengeDetailHeader
            title="OTP Challenge Details"
            description="Loading OTP challenge information..."
          />

          <OtpChallengeLoadingState />
        </div>
      </OtpChallengePageContainer>
    );
  }

  // ---------------------------------------------------------------------------
  // Query error
  // ---------------------------------------------------------------------------

  if (isError || !challenge) {
    return (
      <OtpChallengePageContainer className="py-6">
        <div className="space-y-6">
          <OtpChallengeDetailHeader
            title="OTP Challenge Details"
            description="Review the identity, purpose, status, attempts and lifecycle information of an OTP challenge."
          />

          <OtpChallengeInlineAlert
            variant="danger"
            title="Unable to load OTP challenge"
          >
            <div className="space-y-3">
              <p>
                {getErrorMessage(error)}
              </p>

              <Button
                size="sm"
                variant="outline"
                onClick={() => void refetch()}
              >
                Retry
              </Button>
            </div>
          </OtpChallengeInlineAlert>
        </div>
      </OtpChallengePageContainer>
    );
  }

  // ---------------------------------------------------------------------------
  // OTP Challenge details
  // ---------------------------------------------------------------------------

  return (
    <OtpChallengePageContainer className="py-6">
      <div className="space-y-6">
        <OtpChallengeDetailHeader
          publicId={challenge.publicId}
          title="OTP Challenge Details"
          description="Review OTP challenge identity, purpose, status, verification attempts and lifecycle information."
        />

        <OtpChallengeDetailsLayout
          challenge={challenge}
        />
      </div>
    </OtpChallengePageContainer>
  );
}
