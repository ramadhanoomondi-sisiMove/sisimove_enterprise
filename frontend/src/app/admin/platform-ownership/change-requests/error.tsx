
'use client';

import { useEffect } from 'react';

import { AdminPlatformOwnershipErrorState } from '@/features/admin/platform-ownership/components/shared';

interface AdminPlatformOwnershipChangeRequestsErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function AdminPlatformOwnershipChangeRequestsError({
  error,
  reset,
}: AdminPlatformOwnershipChangeRequestsErrorProps) {
  useEffect(() => {
    console.error(
      'Platform Ownership Change Requests route error:',
      error,
    );
  }, [error]);

  return (
    <div className="mx-auto w-full max-w-7xl">
      <AdminPlatformOwnershipErrorState
        title="Unable to display change requests"
        description="An unexpected error occurred while displaying platform ownership change requests. Please try again."
        retryAction={{
          label: 'Try again',
          onClick: reset,
        }}
      />
    </div>
  );
}
