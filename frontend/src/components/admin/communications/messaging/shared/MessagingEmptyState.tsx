import {
  EmptyState,
  type EmptyStateAction,
} from '@/components/ui';

import type { ReactNode } from 'react';

export interface MessagingEmptyStateProps {
  title?: string;
  description?: string;
  icon?: ReactNode;
  primaryAction?: EmptyStateAction;
  secondaryAction?: EmptyStateAction;
  className?: string;
}

export function MessagingEmptyState({
  title = 'No conversations found',
  description = 'Messaging conversations will appear here when they become available.',
  icon,
  primaryAction,
  secondaryAction,
  className,
}: MessagingEmptyStateProps) {
  return (
    <EmptyState
      icon={icon}
      title={title}
      description={description}
      primaryAction={primaryAction}
      secondaryAction={secondaryAction}
      className={className}
    />
  );
}