
'use client';

// -----------------------------------------------------------------------------
// sisiMove Admin — Authentication Details Page
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Retrieve one Authentication using its public ID.
// - Display its lifecycle, identity and security information.
// - Expose supported administrative Authentication operations.
// - Provide navigation back to the Authentication control center.
//
// Architecture:
// - useAdminAuthentication owns detail retrieval.
// - AuthenticationDetailsLayout owns detail presentation.
// - AuthenticationActionsMenu owns operation interactions.
// - ADMIN_ROUTES owns route definitions.
// - Backend remains authoritative for authorization and lifecycle rules.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// React and Next.js
// -----------------------------------------------------------------------------

import Link from 'next/link';
import { useParams } from 'next/navigation';

// -----------------------------------------------------------------------------
// Feature Hooks
// -----------------------------------------------------------------------------

import { useAdminAuthentication } from '@/features/admin/security/authentications/hooks/useAdminAuthentication';

// -----------------------------------------------------------------------------
// Layout
// -----------------------------------------------------------------------------

import {
  AuthenticationPageContainer,
  AuthenticationDetailHeader,
} from '@/components/admin/security/authentications/layout';

// -----------------------------------------------------------------------------
// Details
// -----------------------------------------------------------------------------

import {
  AuthenticationDetailsLayout,
} from '@/components/admin/security/authentications/details';

// -----------------------------------------------------------------------------
// Operations
// -----------------------------------------------------------------------------

import {
  AuthenticationActionsMenu,
} from '@/components/admin/security/authentications/operations/AuthenticationActionsMenu';

// -----------------------------------------------------------------------------
// Shared Components
// -----------------------------------------------------------------------------

import { AuthenticationPublicId } from '@/components/admin/security/authentications/shared/AuthenticationPublicId';
import { AuthenticationLoadingState } from '@/components/admin/security/authentications/shared/AuthenticationLoadingState';
import { AuthenticationErrorState } from '@/components/admin/security/authentications/shared/AuthenticationErrorState';

// -----------------------------------------------------------------------------
// Routing
// -----------------------------------------------------------------------------

import { ADMIN_ROUTES } from '@/foundation/routing/admin-routes';

// =============================================================================
// Navigation
// =============================================================================

function getIdentityDetailHref(
  identityPublicId: string,
): string {
  return ADMIN_ROUTES.MEMBER(identityPublicId);
}

// =============================================================================
// Page
// =============================================================================

export default function AdminAuthenticationDetailsPage() {
  const params = useParams<{ publicId: string }>();

  const publicId = params.publicId?.trim();

  // ---------------------------------------------------------------------------
  // Authentication Query
  // ---------------------------------------------------------------------------

  const {
    authentication,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useAdminAuthentication(publicId);

  // ---------------------------------------------------------------------------
  // Loading State
  // ---------------------------------------------------------------------------

  if (isLoading) {
    return (
      <AuthenticationPageContainer className="py-6">
        <AuthenticationLoadingState
          label="Loading authentication details..."
        />
      </AuthenticationPageContainer>
    );
  }

  // ---------------------------------------------------------------------------
  // Error State
  // ---------------------------------------------------------------------------

  if (!publicId || isError || !authentication) {
    return (
      <AuthenticationPageContainer className="py-6">
        <AuthenticationErrorState
          title="Unable to load authentication details"
          description={
            !publicId
              ? 'A valid authentication public ID is required.'
              : 'The authentication record could not be retrieved. It may not exist or you may not have permission to view it.'
          }
          onRetry={publicId ? () => refetch() : undefined}
          retryLabel="Try again"
        />

        <div className="mt-4">
          <Link
            href={ADMIN_ROUTES.AUTHENTICATIONS}
            className="text-sm font-medium text-primary hover:underline"
          >
            Back to authentication management
          </Link>
        </div>
      </AuthenticationPageContainer>
    );
  }

  // ---------------------------------------------------------------------------
  // Authentication Details
  // ---------------------------------------------------------------------------

  return (
    <AuthenticationPageContainer className="py-6">
      <div className="space-y-6">
        {/* Detail Header */}
        <AuthenticationDetailHeader
          title="Authentication details"
          description="Review authentication lifecycle, credential security, failed authentication attempts, lock information and audit timestamps."
          navigation={
            <Link
              href={ADMIN_ROUTES.AUTHENTICATIONS}
              className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition hover:text-foreground"
            >
              <span aria-hidden="true">←</span>
              Back to authentications
            </Link>
          }
          identifier={
            <AuthenticationPublicId
              publicId={authentication.publicId}
            />
          }
          status={authentication.status}
          actions={
            <AuthenticationActionsMenu
              authentication={authentication}
            />
          }
        />

        {/* Background Refresh */}
        {isFetching && (
          <p
            role="status"
            className="text-sm text-muted-foreground"
          >
            Refreshing authentication details...
          </p>
        )}

        {/* Authentication Details */}
        <AuthenticationDetailsLayout
          authentication={authentication}
          getIdentityHref={getIdentityDetailHref}
        />
      </div>
    </AuthenticationPageContainer>
  );
}
