
'use client';

import { Button } from '@/components/ui';

import {
  MessagingErrorState,
} from '@/components/admin/communications/messaging/shared';

interface AdminMessagingMessageErrorProps {
  readonly error: Error & { digest?: string };
  readonly reset: () => void;
}

export default function AdminMessagingMessageError({
  reset,
}: AdminMessagingMessageErrorProps) {
  return (
    <div className="space-y-4">
      <MessagingErrorState
        title="Unable to load message"
        description="Something went wrong while loading this message. Please try again."
      />

      <Button
        type="button"
        variant="outline"
        onClick={reset}
      >
        Try again
      </Button>
    </div>
  );
}
