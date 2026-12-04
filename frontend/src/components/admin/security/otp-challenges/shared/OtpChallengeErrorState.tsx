import { ErrorState } from '@/components/ui';

export interface OtpChallengeErrorStateProps {
  readonly title?: string;
  readonly description?: string;
  readonly onRetry?: () => void;
}

export function OtpChallengeErrorState({
  title = 'Unable to load OTP challenges',
  description = 'We could not retrieve the OTP challenge information. Please try again.',
  onRetry,
}: OtpChallengeErrorStateProps) {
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