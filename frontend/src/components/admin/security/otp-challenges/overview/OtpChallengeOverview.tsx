
'use client';

import { ErrorState } from '@/components/ui';

import { useAdminOtpChallenges } from '@/features/admin/security/otp-challenges/hooks';

import { OtpChallengeExpirationSummary } from './OtpChallengeExpirationSummary';
import { OtpChallengeMetricGrid } from './OtpChallengeMetricGrid';
import { OtpChallengePurposeDistribution } from './OtpChallengePurposeDistribution';
import { OtpChallengeStatusDistribution } from './OtpChallengeStatusDistribution';

export interface OtpChallengeOverviewProps {
  readonly className?: string;
}

export function OtpChallengeOverview({
  className,
}: OtpChallengeOverviewProps) {
  const { challenges, query } = useAdminOtpChallenges();

  if (query.isLoading) {
    return (
      <div
        className={className}
        aria-label="Loading OTP challenge overview"
        aria-busy="true"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }, (_, index) => (
            <div
              key={index}
              className="h-36 animate-pulse rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--background-muted)]"
            />
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-2">
          {Array.from({ length: 2 }, (_, index) => (
            <div
              key={index}
              className="h-64 animate-pulse rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--background-muted)]"
            />
          ))}
        </div>

        <div className="mt-6 h-48 animate-pulse rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--background-muted)]" />
      </div>
    );
  }

  if (query.error) {
    const message =
      query.error instanceof Error
        ? query.error.message
        : 'An unexpected error occurred while loading OTP challenge information.';

    return (
      <div className={className}>
        <ErrorState
          title="Unable to load OTP challenge overview"
          description={message}
          retryAction={{
            label: 'Retry',
            onClick: () => {
              void query.refetch();
            },
          }}
        />
      </div>
    );
  }

  return (
    <section
      className={className}
      aria-labelledby="otp-challenge-overview-title"
    >
      <div className="mb-6">
        <h2
          id="otp-challenge-overview-title"
          className="text-lg font-semibold text-[var(--foreground)]"
        >
          OTP challenge overview
        </h2>

        <p className="mt-1 text-sm text-[var(--foreground-muted)]">
          A summary of active OTP challenges, verification status,
          challenge purposes and expiration information.
        </p>
      </div>

      <OtpChallengeMetricGrid challenges={challenges} />

      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-2">
        <OtpChallengeStatusDistribution challenges={challenges} />

        <OtpChallengePurposeDistribution challenges={challenges} />
      </div>

      <div className="mt-6">
        <OtpChallengeExpirationSummary challenges={challenges} />
      </div>

      {query.isFetching && (
        <p
          className="mt-4 text-xs text-[var(--foreground-muted)]"
          role="status"
        >
          Refreshing OTP challenge information…
        </p>
      )}
    </section>
  );
}
