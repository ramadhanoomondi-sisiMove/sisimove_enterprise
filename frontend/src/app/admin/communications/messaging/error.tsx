
'use client';

import {
  useEffect,
} from 'react';

import {
  MessagingErrorState,
} from '@/components/admin/communications/messaging/shared';

export interface AdminMessagingErrorProps {
  readonly error: Error & {
    digest?: string;
  };
  readonly reset: () => void;
}

export default function AdminMessagingError({
  error,
  reset,
}: AdminMessagingErrorProps) {
  useEffect(() => {
    console.error(
      'Messaging Management route error:',
      error,
    );
  }, [error]);

  return (
    <div className="flex min-h-[400px] items-center justify-center px-4 py-12">
      <MessagingErrorState
        title="Messaging Management unavailable"
        description={
          error.digest
            ? `Something went wrong while loading Messaging Management. Error reference: ${error.digest}`
            : 'Something went wrong while loading Messaging Management. Please try again.'
        }
        retryAction={{
          label: 'Try again',
          onClick: reset,
        }}
        className="w-full max-w-lg"
      />
    </div>
  );
}
