
import {
  ErrorState,
  type ErrorStateAction,
} from '@/components/ui';

import type { ReactNode } from 'react';

export interface AccountingErrorStateProps {
  readonly title?: string;
  readonly description?: string;
  readonly icon?: ReactNode;
  readonly retryAction?: ErrorStateAction;
  readonly className?: string;
}

export function AccountingErrorState({
  title = 'Unable to load accounting data',
  description = 'The accounting information could not be retrieved. Please try again.',
  icon,
  retryAction,
  className,
}: AccountingErrorStateProps) {
  return (
    <ErrorState
      title={title}
      description={description}
      icon={icon}
      retryAction={retryAction}
      className={className}
    />
  );
}
