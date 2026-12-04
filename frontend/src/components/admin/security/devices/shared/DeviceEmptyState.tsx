import { EmptyState } from '@/components/ui';

export interface DeviceEmptyStateProps {
  readonly title?: string;
  readonly description?: string;
  readonly onClearFilters?: () => void;
  readonly clearFiltersLabel?: string;
  readonly className?: string;
}

export function DeviceEmptyState({
  title = 'No devices found',
  description = 'There are no devices to display for the current view.',
  onClearFilters,
  clearFiltersLabel = 'Clear filters',
  className,
}: DeviceEmptyStateProps) {
  return (
    <EmptyState
      title={title}
      description={description}
      className={className}
      secondaryAction={
        onClearFilters
          ? {
              label: clearFiltersLabel,
              variant: 'outline',
              onClick: onClearFilters,
            }
          : undefined
      }
    />
  );
}