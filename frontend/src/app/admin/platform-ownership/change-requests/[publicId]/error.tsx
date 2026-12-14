
'use client';

import { useEffect } from 'react';

import { AdminPlatformOwnershipErrorState } from '@/features/admin/platform-ownership/components/shared';

interface AdminPlatformOwnershipChangeRequestDetailsErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function AdminPlatformOwnershipChangeRequestDetailsError({
  error,
  reset,
}: AdminPlatformOwnershipChangeRequestDetailsErrorProps) {
  useEffect(() => {
    console.error(
      'Platform Ownership Change Request Details route error:',
      error,
    );
  }, [error]);

  return (
    <div className="mx-auto w-full max-w-7xl">
      <AdminPlatformOwnershipErrorState
        title="Unable to display change request"
        description="An unexpected error occurred while displaying this ownership change request. Please try again."
        retryAction={{
          label: 'Try again',
          onClick: reset,
        }}
      />
    </div>
  );
}
