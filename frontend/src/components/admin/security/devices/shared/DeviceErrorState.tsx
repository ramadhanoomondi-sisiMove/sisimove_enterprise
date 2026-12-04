import { ErrorState } from '@/components/ui';

export interface DeviceErrorStateProps {
  readonly title?: string;
  readonly description?: string;
  readonly onRetry?: () => void;
  readonly retryLabel?: string;
  readonly className?: string;
}

export function DeviceErrorState({
  title = 'Unable to load devices',
  description = 'Something went wrong while retrieving device information. Please try again.',
  onRetry,
  retryLabel = 'Try again',
  className,
}: DeviceErrorStateProps) {
  return (
    <ErrorState
      title={title}
      description={description}
      className={className}
      retryAction={
        onRetry
          ? {
              label: retryLabel,
              onClick: onRetry,
            }
          : undefined
      }
    />
  );
}