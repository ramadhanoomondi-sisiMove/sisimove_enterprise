
import { EmptyState } from '@/components/ui/empty-state';

interface IdentityEmptyStateProps {
  readonly title?: string;
  readonly description?: string;
  readonly onClearFilters?: () => void;
}

export function IdentityEmptyState({
  title = 'No identities found',
  description = 'There are no identity records matching your current view.',
  onClearFilters,
}: IdentityEmptyStateProps) {
  return (
    <EmptyState
      title={title}
      description={description}
      secondaryAction={
        onClearFilters
          ? {
              label: 'Clear filters',
              variant: 'outline',
              onClick: onClearFilters,
            }
          : undefined
      }
    />
  );
}
