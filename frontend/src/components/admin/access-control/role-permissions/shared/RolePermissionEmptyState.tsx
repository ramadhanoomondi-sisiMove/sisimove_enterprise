import { EmptyState } from '@/components/ui';

export interface RolePermissionEmptyStateProps {
  title?: string;
  description?: string;
  onAssignPermission?: () => void;
}

export function RolePermissionEmptyState({
  title = 'No role permissions found',
  description = 'There are currently no permission assignments. Assign a permission to a role to get started.',
  onAssignPermission,
}: RolePermissionEmptyStateProps) {
  return (
    <EmptyState
      title={title}
      description={description}
      primaryAction={
        onAssignPermission
          ? {
              label: 'Assign permission',
              onClick: onAssignPermission,
              variant: 'primary',
            }
          : undefined
      }
    />
  );
}