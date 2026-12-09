
'use client';

import { useEffect } from 'react';

import { Button } from '@/components/ui';

import {
  MessagingErrorState,
} from '@/components/admin/communications/messaging/shared';

interface AdminMessagingConversationDetailsErrorProps {
  error: Error & {
    digest?: string;
  };
  reset: () => void;
}

export default function AdminMessagingConversationDetailsError({
  error,
  reset,
}: AdminMessagingConversationDetailsErrorProps) {
  useEffect(() => {
    console.error(
      'Admin messaging conversation details error:',
      error,
    );
  }, [error]);

  return (
    <div className="space-y-4">
      <MessagingErrorState
        title="Unable to load conversation"
        description="Something went wrong while displaying this conversation. Please try again."
      />

      <div className="flex justify-center">
        <Button
          type="button"
          onClick={reset}
        >
          Try again
        </Button>
      </div>
    </div>
  );
}
