
'use client';

import { ErrorState } from '@/components/ui';

interface AdminNotificationDirectoryErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function AdminNotificationDirectoryError({
  error,
  reset,
}: AdminNotificationDirectoryErrorProps) {
  return (
    <ErrorState
      title="Unable to load notification directory"
      description={
        error.message ||
        'An unexpected error occurred while displaying notifications.'
      }
      retryAction={{
        label: 'Try again',
        onClick: reset,
      }}
    />
  );
}
