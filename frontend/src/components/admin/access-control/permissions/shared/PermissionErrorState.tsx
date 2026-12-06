
import {
  ErrorState,
} from '@/components/ui';

export interface PermissionErrorStateProps {
  title?: string;
  description?: string;
  onRetry?: () => void;
}

export function PermissionErrorState({
  title = 'Unable to load permissions',
  description = 'We could not retrieve the permission information. Please try again.',
  onRetry,
}: PermissionErrorStateProps) {
  return (
    <ErrorState
      title={title}
      description={description}
      retryAction={
        onRetry
          ? {
              label: 'Try again',
              onClick: onRetry,
              variant: 'primary',
            }
          : undefined
      }
    />
  );
}
