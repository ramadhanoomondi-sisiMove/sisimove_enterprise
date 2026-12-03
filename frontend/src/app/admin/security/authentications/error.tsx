
'use client';

import { AuthenticationErrorState } from '@/components/admin/security/authentications/shared/AuthenticationErrorState';

// =============================================================================
// Types
// =============================================================================

interface AuthenticationDirectoryErrorProps {
  readonly error: Error & {
    readonly digest?: string;
  };
  readonly reset: () => void;
}

// =============================================================================
// Error Boundary
// =============================================================================

export default function AuthenticationDirectoryError({
  reset,
}: AuthenticationDirectoryErrorProps) {
  return (
    <main className="page-container min-w-0 py-6">
      <AuthenticationErrorState
        title="Authentication directory unavailable"
        description="An unexpected error occurred while displaying the authentication directory. Please try again."
        onRetry={reset}
        retryLabel="Try again"
      />
    </main>
  );
}
