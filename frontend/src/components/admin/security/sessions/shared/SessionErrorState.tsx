
// -----------------------------------------------------------------------------
// sisiMove Admin — Session Error State
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Present Session loading or retrieval errors.
// - Reuse the shared ErrorState primitive.
// - Delegate retry behavior to the consuming component.
//
// -----------------------------------------------------------------------------

import {
  ErrorState,
} from '@/components/ui';

export interface SessionErrorStateProps {
  readonly title?: string;
  readonly description?: string;
  readonly onRetry?: () => void;
  readonly className?: string;
}

export function SessionErrorState({
  title = 'Unable to load Sessions',
  description = 'We could not retrieve the Session information. Please try again.',
  onRetry,
  className,
}: SessionErrorStateProps) {
  return (
    <ErrorState
      title={title}
      description={description}
      retryAction={
        onRetry
          ? {
              label: 'Try again',
              onClick: onRetry,
            }
          : undefined
      }
      className={className}
    />
  );
}

export default SessionErrorState;
