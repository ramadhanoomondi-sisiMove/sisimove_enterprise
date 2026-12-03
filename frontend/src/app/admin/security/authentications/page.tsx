
'use client';

// -----------------------------------------------------------------------------
// sisiMove Admin — Authentication Control Center
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Display the Authentication control-center header.
// - Show authentication security metrics and operational summaries.
// - Delegate authentication search, filtering and pagination
//   to AuthenticationDirectory.
// - Maintain a consistent security control-center layout.
//
// Architecture:
// - AuthenticationOverview owns overview data presentation.
// - AuthenticationDirectory owns collection presentation and interactions.
// - Feature hooks own API access and server-state management.
// - Backend permissions and authentication lifecycle rules remain authoritative.
//
// Important:
// - The backend currently has no authentication directory/list endpoint.
// - Only authentication IDs from a trusted source should be supplied.
// - No fabricated authentication records or platform-wide metrics are introduced.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Models
// -----------------------------------------------------------------------------

import type { AdminAuthentication } from '@/features/admin/security/authentications/models';

// -----------------------------------------------------------------------------
// Routing
// -----------------------------------------------------------------------------

import { ADMIN_ROUTES } from '@/foundation/routing/admin-routes';

// -----------------------------------------------------------------------------
// Layout
// -----------------------------------------------------------------------------

import {
  AuthenticationPageContainer,
  AuthenticationControlCenterHeader,
} from '@/components/admin/security/authentications/layout';

// -----------------------------------------------------------------------------
// Overview
// -----------------------------------------------------------------------------

import {
  AuthenticationOverview,
} from '@/components/admin/security/authentications/overview';

// -----------------------------------------------------------------------------
// Directory
// -----------------------------------------------------------------------------

import {
  AuthenticationDirectory,
} from '@/components/admin/security/authentications/directory';

// =============================================================================
// Authentication Directory Data
// =============================================================================

// The current backend does not expose a directory/list endpoint.
//
// Supply known authentication public IDs from a trusted data source.
// Keep this empty until a real source is connected.

const authenticationPublicIds: readonly string[] = [];

// =============================================================================
// Navigation
// =============================================================================

// Overview navigation contract:
// (publicId: string) => string

function getAuthenticationOverviewDetailHref(
  publicId: string,
): string {
  return ADMIN_ROUTES.AUTHENTICATION(publicId);
}

// Directory navigation contract:
// (authentication: AdminAuthentication) => string

function getAuthenticationDirectoryDetailHref(
  authentication: AdminAuthentication,
): string {
  return ADMIN_ROUTES.AUTHENTICATION(authentication.publicId);
}

// Identity navigation contract:
// (identityPublicId: string) => string
//
// The canonical route configuration uses MEMBER for identity detail.

function getIdentityDetailHref(
  identityPublicId: string,
): string {
  return ADMIN_ROUTES.MEMBER(identityPublicId);
}

// =============================================================================
// Page
// =============================================================================

export default function AdminAuthenticationsPage() {
  return (
    <AuthenticationPageContainer className="py-6">
      <div className="space-y-6">
        {/* Control Center Header */}
        <AuthenticationControlCenterHeader
          title="Authentication Management"
          description="Monitor authentication status, password security, failed authentication attempts, account locks, and authentication lifecycle activity across the sisiMove platform."
        />

        {/* Authentication Overview */}
        <AuthenticationOverview
          authenticationPublicIds={authenticationPublicIds}
          getDetailHref={getAuthenticationOverviewDetailHref}
        />

        {/* Authentication Directory */}
        <AuthenticationDirectory
          authenticationPublicIds={authenticationPublicIds}
          getDetailHref={getAuthenticationDirectoryDetailHref}
          getIdentityHref={getIdentityDetailHref}
        />
      </div>
    </AuthenticationPageContainer>
  );
}
