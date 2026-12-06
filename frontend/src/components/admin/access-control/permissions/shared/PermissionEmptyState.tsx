
import {
  EmptyState,
} from '@/components/ui';

export interface PermissionEmptyStateProps {
  title?: string;
  description?: string;
  onCreatePermission?: () => void;
}

export function PermissionEmptyState({
  title = 'No permissions found',
  description = 'There are currently no permissions to display.',
  onCreatePermission,
}: PermissionEmptyStateProps) {
  return (
    <EmptyState
      title={title}
      description={description}
      primaryAction={
        onCreatePermission
          ? {
              label: 'Create permission',
              onClick: onCreatePermission,
              variant: 'primary',
            }
          : undefined
      }
    />
  );
}
