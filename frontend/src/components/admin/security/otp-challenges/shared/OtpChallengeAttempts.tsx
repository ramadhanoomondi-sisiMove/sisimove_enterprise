import { Badge } from '@/components/ui';

export interface OtpChallengeAttemptsProps {
  readonly attempts: number;
  readonly maxAttempts: number;
  readonly attemptsRemaining: number;
}

export function OtpChallengeAttempts({
  attempts,
  maxAttempts,
  attemptsRemaining,
}: OtpChallengeAttemptsProps) {
  const variant =
    attemptsRemaining <= 0
      ? 'danger'
      : attemptsRemaining === 1
        ? 'warning'
        : 'default';

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-sm font-medium text-[var(--foreground)]">
        {attempts} / {maxAttempts}
      </span>

      <Badge size="sm" variant={variant}>
        {attemptsRemaining} remaining
      </Badge>
    </div>
  );
}