'use client';

// -----------------------------------------------------------------------------
// sisiMove Admin — Role Details Error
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

export interface AdminRoleDetailsErrorProps {
  readonly error: Error & {
    digest?: string;
  };
  readonly reset: () => void;
}

// =============================================================================
// Error
// =============================================================================

export default function AdminRoleDetailsError({
  error,
  reset,
}: AdminRoleDetailsErrorProps) {
  useEffect(() => {
    console.error('Role Details route error:', error);
  }, [error]);

  return (
    <RolePageContainer className="py-6">
      <ErrorState
        title="Unable to load role details"
        description="An unexpected error occurred while displaying this role. Please try again."
        retryAction={{
          label: 'Retry',
          onClick: reset,
        }}
      />
    </RolePageContainer>
  );
}