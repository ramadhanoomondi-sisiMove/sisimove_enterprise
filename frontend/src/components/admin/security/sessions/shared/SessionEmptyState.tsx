
// -----------------------------------------------------------------------------
// sisiMove Admin — Session Empty State
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Present an empty Sessions collection.
// - Reuse the shared EmptyState primitive.
// - Allow the consuming surface to provide contextual actions.
//
// -----------------------------------------------------------------------------

import {
  EmptyState,
} from '@/components/ui';

import type {
  EmptyStateAction,
} from '@/components/ui';

export interface SessionEmptyStateProps {
  readonly title?: string;
  readonly description?: string;
  readonly action?: EmptyStateAction;
  readonly className?: string;
}

export function SessionEmptyState({
  title = 'No Sessions found',
  description = 'There are no Session records to display.',
  action,
  className,
}: SessionEmptyStateProps) {
  return (
    <EmptyState
      title={title}
      description={description}
      primaryAction={action}
      className={className}
    />
  );
}

export default SessionEmptyState;
