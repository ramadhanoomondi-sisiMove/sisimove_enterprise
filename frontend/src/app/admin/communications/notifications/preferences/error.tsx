
'use client';

import { ErrorState } from '@/components/ui';

interface AdminNotificationPreferencesErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function AdminNotificationPreferencesError({
  error,
  reset,
}: AdminNotificationPreferencesErrorProps) {
  return (
    <ErrorState
      title="Unable to load notification preferences"
      description={
        error.message ||
        'An unexpected error occurred while displaying notification preferences.'
      }
      retryAction={{
        label: 'Try again',
        onClick: reset,
      }}
    />
  );
}
