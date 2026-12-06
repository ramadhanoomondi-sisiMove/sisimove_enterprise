import { ErrorState } from '@/components/ui';

export interface RolePermissionErrorStateProps {
  title?: string;
  description?: string;
  onRetry?: () => void;
}

export function RolePermissionErrorState({
  title = 'Unable to load role permissions',
  description = 'Something went wrong while retrieving role permissions. Please try again.',
  onRetry,
}: RolePermissionErrorStateProps) {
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