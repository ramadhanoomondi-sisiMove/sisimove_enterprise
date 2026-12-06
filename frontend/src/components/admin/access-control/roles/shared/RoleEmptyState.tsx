import { EmptyState } from '@/components/ui';

export interface RoleEmptyStateProps {
  readonly title?: string;
  readonly description?: string;
  readonly onCreateRole?: () => void;
}

export function RoleEmptyState({
  title = 'No roles found',
  description = 'There are currently no roles matching this view.',
  onCreateRole,
}: RoleEmptyStateProps) {
  return (
    <EmptyState
      title={title}
      description={description}
      primaryAction={
        onCreateRole
          ? {
              label: 'Create role',
              onClick: onCreateRole,
              variant: 'primary',
            }
          : undefined
      }
    />
  );
}