import type { ReactNode } from 'react';

import { cn } from '@/foundation/utils/cn';

export interface OtpChallengeControlCenterHeaderProps {
  readonly title?: string;
  readonly description?: string;
  readonly eyebrow?: string;
  readonly actions?: ReactNode;
  readonly className?: string;
}

export function OtpChallengeControlCenterHeader({
  title = 'OTP Challenges',
  description = 'Monitor active one-time password challenges and review their verification status.',
  eyebrow = 'Security',
  actions,
  className,
}: OtpChallengeControlCenterHeaderProps) {
  return (
    <header
      className={cn(
        'flex flex-col gap-4',
        'sm:flex-row sm:items-start sm:justify-between',
        className,
      )}
    >
      <div className="min-w-0 space-y-2">
        {eyebrow && (
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--foreground-muted)]">
            {eyebrow}
          </p>
        )}

        <h1 className="text-2xl font-semibold tracking-tight text-[var(--foreground)] sm:text-3xl">
          {title}
        </h1>

        {description && (
          <p className="max-w-2xl text-sm leading-6 text-[var(--foreground-muted)] sm:text-base">
            {description}
          </p>
        )}
      </div>

      {actions && (
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {actions}
        </div>
      )}
    </header>
  );
}