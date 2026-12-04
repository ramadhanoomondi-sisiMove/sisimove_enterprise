import { EmptyState } from '@/components/ui';

export interface OtpChallengeEmptyStateProps {
  readonly title?: string;
  readonly description?: string;
  readonly onReset?: () => void;
}

export function OtpChallengeEmptyState({
  title = 'No OTP challenges found',
  description = 'There are currently no OTP challenges matching this view.',
  onReset,
}: OtpChallengeEmptyStateProps) {
  return (
    <EmptyState
      title={title}
      description={description}
      secondaryAction={
        onReset
          ? {
              label: 'Clear filters',
              variant: 'outline',
              onClick: onReset,
            }
          : undefined
      }
    />
  );
}