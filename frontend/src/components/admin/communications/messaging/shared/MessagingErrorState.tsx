import {
  ErrorState,
  type ErrorStateAction,
} from '@/components/ui';

import type { ReactNode } from 'react';

export interface MessagingErrorStateProps {
  title?: string;
  description?: string;
  icon?: ReactNode;
  retryAction?: ErrorStateAction;
  secondaryAction?: ErrorStateAction;
  className?: string;
}

export function MessagingErrorState({
  title = 'Unable to load messages',
  description = 'We could not retrieve the messaging information. Please try again.',
  icon,
  retryAction,
  secondaryAction,
  className,
}: MessagingErrorStateProps) {
  return (
    <ErrorState
      icon={icon}
      title={title}
      description={description}
      retryAction={retryAction}
      secondaryAction={secondaryAction}
      className={className}
    />
  );
}