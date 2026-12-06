'use client';

// -----------------------------------------------------------------------------
// sisiMove Admin — Role Management Error
// -----------------------------------------------------------------------------

import {
  useEffect,
} from 'react';

import {
  RolePageContainer,
} from '@/components/admin/access-control/roles/layout';

import {
  ErrorState,
} from '@/components/ui';

// =============================================================================
// Types
// =============================================================================

export interface AdminRolesErrorProps {
  readonly error: Error & {
    digest?: string;
  };
  readonly reset: () => void;
}

// =============================================================================
// Error
// =============================================================================

export default function AdminRolesError({
  error,
  reset,
}: AdminRolesErrorProps) {
  useEffect(() => {
    // Keep the route error available for application-level diagnostics.
    console.error('Role Management route error:', error);
  }, [error]);

  return (
    <RolePageContainer className="py-6">
      <ErrorState
        title="Unable to load Role Management"
        description="An unexpected error occurred while loading the role management page. Please try again."
        retryAction={{
          label: 'Retry',
          onClick: reset,
        }}
      />
    </RolePageContainer>
  );
}