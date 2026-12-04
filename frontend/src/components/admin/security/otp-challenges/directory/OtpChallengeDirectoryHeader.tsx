
import { cn } from '@/foundation/utils/cn';

export interface OtpChallengeDirectoryHeaderProps {
  readonly totalChallenges: number;
  readonly filteredChallenges: number;
  readonly activeFilterCount: number;
  readonly className?: string;
}

export function OtpChallengeDirectoryHeader({
  totalChallenges,
  filteredChallenges,
  activeFilterCount,
  className,
}: OtpChallengeDirectoryHeaderProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between',
        className,
      )}
    >
      <div>
        <h2
          id="otp-challenge-directory-title"
          className="text-lg font-semibold text-[var(--foreground)]"
        >
          OTP challenge directory
        </h2>

        <p className="mt-1 text-sm text-[var(--foreground-muted)]">
          Search and review active one-time password challenges.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3 text-sm">
        <span className="text-[var(--foreground-muted)]">
          Showing{' '}
          <strong className="font-semibold text-[var(--foreground)]">
            {filteredChallenges}
          </strong>
          {' '}of{' '}
          <strong className="font-semibold text-[var(--foreground)]">
            {totalChallenges}
          </strong>
          {' '}challenges
        </span>

        {activeFilterCount > 0 && (
          <span className="rounded-full bg-[var(--background-muted)] px-2.5 py-1 text-xs font-medium text-[var(--foreground-secondary)]">
            {activeFilterCount} active filters
          </span>
        )}
      </div>
    </div>
  );
}
