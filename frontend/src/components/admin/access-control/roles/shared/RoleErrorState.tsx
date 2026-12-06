import { ErrorState } from '@/components/ui';

export interface RoleErrorStateProps {
  readonly title?: string;
  readonly description?: string;
  readonly onRetry?: () => void;
}

export function RoleErrorState({
  title = 'Unable to load roles',
  description = 'Something went wrong while retrieving role information. Please try again.',
  onRetry,
}: RoleErrorStateProps) {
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