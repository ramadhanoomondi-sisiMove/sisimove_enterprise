
import { ErrorState } from '@/components/ui/error-state';

interface IdentityErrorStateProps {
  readonly title?: string;
  readonly description?: string;
  readonly onRetry?: () => void;
}

export function IdentityErrorState({
  title = 'Unable to load identities',
  description = 'An error occurred while retrieving identity information.',
  onRetry,
}: IdentityErrorStateProps) {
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
    />
  );
}
