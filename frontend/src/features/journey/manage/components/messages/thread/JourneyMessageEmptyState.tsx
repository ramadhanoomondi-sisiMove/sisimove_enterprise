
import { MessageCircle } from 'lucide-react';

import { EmptyState } from '@/components/ui/empty-state';

export interface JourneyMessageEmptyStateProps {
  readonly title?: string;
  readonly description?: string;
}

export function JourneyMessageEmptyState({
  title = 'No messages yet',
  description = 'Messages shared in this journey conversation will appear here.',
}: JourneyMessageEmptyStateProps) {
  return (
    <EmptyState
      icon={<MessageCircle />}
      title={title}
      description={description}
    />
  );
}

export default JourneyMessageEmptyState;
