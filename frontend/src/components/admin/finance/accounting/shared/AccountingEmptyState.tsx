
import {
  EmptyState,
  type EmptyStateAction,
} from '@/components/ui';

import type { ReactNode } from 'react';

export interface AccountingEmptyStateProps {
  readonly title: string;
  readonly description?: string;
  readonly icon?: ReactNode;
  readonly action?: EmptyStateAction;
  readonly className?: string;
}

export function AccountingEmptyState({
  title,
  description,
  icon,
  action,
  className,
}: AccountingEmptyStateProps) {
  return (
    <EmptyState
      title={title}
      description={description}
      icon={icon}
      primaryAction={action}
      className={className}
    />
  );
}
