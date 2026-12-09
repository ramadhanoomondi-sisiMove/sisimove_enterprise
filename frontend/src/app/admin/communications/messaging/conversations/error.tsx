
'use client';

import { useEffect } from 'react';

import { Button } from '@/components/ui';

import {
  MessagingErrorState,
} from '@/components/admin/communications/messaging/shared';

// =============================================================================
// Conversations Error
// =============================================================================

interface AdminMessagingConversationsErrorProps {
  error: Error & {
    digest?: string;
  };
  reset: () => void;
}

export default function AdminMessagingConversationsError({
  error,
  reset,
}: AdminMessagingConversationsErrorProps) {
  useEffect(() => {
    console.error('Messaging conversations route error:', error);
  }, [error]);

  return (
    <div className="flex min-h-[320px] flex-col items-center justify-center gap-4">
      <MessagingErrorState
        title="Unable to load conversations"
        description="We could not retrieve the messaging conversations. Please try again."
      />

      <Button
        type="button"
        variant="primary"
        size="md"
        onClick={reset}
      >
        Try again
      </Button>
    </div>
  );
}
