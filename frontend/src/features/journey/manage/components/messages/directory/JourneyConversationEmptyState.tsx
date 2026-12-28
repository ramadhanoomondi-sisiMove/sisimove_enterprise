
import { MessageSquare } from 'lucide-react';

import { EmptyState } from '@/components/ui/empty-state';

export interface JourneyConversationEmptyStateProps {
  readonly title?: string;
  readonly description?: string;
}

export function JourneyConversationEmptyState({
  title = 'No conversations yet',
  description = 'Your journey conversations will appear here once they are available.',
}: JourneyConversationEmptyStateProps) {
  return (
    <EmptyState
      icon={<MessageSquare />}
      title={title}
      description={description}
    />
  );
}

export default JourneyConversationEmptyState;
