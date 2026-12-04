import type { ReactNode } from 'react';

import { cn } from '@/foundation/utils/cn';

export interface OtpChallengePageToolbarProps {
  readonly children?: ReactNode;
  readonly actions?: ReactNode;
  readonly className?: string;
  readonly ariaLabel?: string;
}

export function OtpChallengePageToolbar({
  children,
  actions,
  className,
  ariaLabel = 'OTP challenge page controls',
}: OtpChallengePageToolbarProps) {
  return (
    <div
      role="toolbar"
      aria-label={ariaLabel}
      className={cn(
        'flex flex-col gap-3',
        'rounded-[var(--radius-lg)]',
        'border border-[var(--border)]',
        'bg-[var(--surface)]',
        'p-3 sm:p-4',
        'lg:flex-row lg:items-center lg:justify-between',
        className,
      )}
    >
      {children && (
        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-3">
          {children}
        </div>
      )}

      {actions && (
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {actions}
        </div>
      )}
    </div>
  );
}