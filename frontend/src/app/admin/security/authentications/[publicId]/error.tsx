
'use client';

// -----------------------------------------------------------------------------
// sisiMove Admin — Authentication Details Error Boundary
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Catch unexpected errors in the Authentication detail route.
// - Display a recoverable error state.
// - Allow Next.js to retry rendering the route.
//
// -----------------------------------------------------------------------------

import Link from 'next/link';

import { ADMIN_ROUTES } from '@/foundation/routing/admin-routes';

import { AuthenticationPageContainer } from '@/components/admin/security/authentications/layout';

import { AuthenticationErrorState } from '@/components/admin/security/authentications/shared/AuthenticationErrorState';

// =============================================================================
// Types
// =============================================================================

interface AuthenticationDetailsErrorProps {
  readonly error: Error & {
    readonly digest?: string;
  };

  readonly reset: () => void;
}

// =============================================================================
// Error Boundary
// =============================================================================

export default function AuthenticationDetailsError({
  reset,
}: AuthenticationDetailsErrorProps) {
  return (
    <AuthenticationPageContainer className="py-6">
      <div className="space-y-4">
        <AuthenticationErrorState
          title="Authentication details unavailable"
          description="An unexpected error occurred while displaying this authentication record. Please try again."
          onRetry={reset}
          retryLabel="Try again"
        />

        <Link
          href={ADMIN_ROUTES.AUTHENTICATIONS}
          className="inline-flex text-sm font-medium text-primary hover:underline"
        >
          Back to authentication management
        </Link>
      </div>
    </AuthenticationPageContainer>
  );
}
