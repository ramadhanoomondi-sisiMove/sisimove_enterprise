
'use client';

import { useEffect } from 'react';

import { AdminPlatformOwnershipErrorState } from '@/features/admin/platform-ownership/components/shared';

interface AdminPlatformOwnershipAuditEventsErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function AdminPlatformOwnershipAuditEventsError({
  error,
  reset,
}: AdminPlatformOwnershipAuditEventsErrorProps) {
  useEffect(() => {
    console.error(
      'Platform Ownership Audit Events route error:',
      error,
    );
  }, [error]);

  return (
    <div className="mx-auto w-full max-w-7xl">
      <AdminPlatformOwnershipErrorState
        title="Unable to display audit events"
        description="An unexpected error occurred while displaying the platform ownership audit history. Please try again."
        retryAction={{
          label: 'Try again',
          onClick: reset,
        }}
      />
    </div>
  );
}
