
import {
  EmptyState,
  type EmptyStateProps,
} from '@/components/ui';

// -----------------------------------------------------------------------------
// sisiMove Admin — Settlement Empty State
// -----------------------------------------------------------------------------

export interface SettlementEmptyStateProps
  extends Omit<EmptyStateProps, 'title'> {
  readonly title?: string;
}

export function SettlementEmptyState({
  title = 'No settlements found',
  description = 'There are no financial settlements to display.',
  ...props
}: SettlementEmptyStateProps) {
  return (
    <EmptyState
      title={title}
      description={description}
      {...props}
    />
  );
}
