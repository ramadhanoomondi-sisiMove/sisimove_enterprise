'use client';

import { Card } from '@/components/ui';

import {
  MessagingEmptyState,
} from '../shared';

// =============================================================================
// Props
// =============================================================================

export interface MessagingConversationActivityProps {
  readonly className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function MessagingConversationActivity({
  className,
}: MessagingConversationActivityProps) {
  return (
    <Card
      className={className}
      header={
        <div>
          <h3 className="text-sm font-semibold text-[var(--foreground)]">
            Conversation Activity
          </h3>

          <p className="text-xs text-[var(--foreground-muted)]">
            Recent conversation activity and lifecycle events.
          </p>
        </div>
      }
    >
      <MessagingEmptyState
        title="No activity available"
        description="Conversation activity tracking has not been enabled for the messaging overview."
      />
    </Card>
  );
}

export default MessagingConversationActivity;