
import type { ReactNode } from 'react';

import { cn } from '@/foundation/utils/cn';

export type OtpChallengeMetricTone =
  | 'default'
  | 'success'
  | 'warning'
  | 'danger';

export interface OtpChallengeMetricCardProps {
  readonly label: string;
  readonly value: number | string;
  readonly description?: string;
  readonly icon?: ReactNode;
  readonly tone?: OtpChallengeMetricTone;
  readonly className?: string;
}

const TONE_STYLES: Record<OtpChallengeMetricTone, string> = {
  default:
    'border-[var(--border)] bg-[var(--background)]',
  success:
    'border-emerald-500/20 bg-emerald-500/5',
  warning:
    'border-amber-500/20 bg-amber-500/5',
  danger:
    'border-red-500/20 bg-red-500/5',
};

const VALUE_TONE_STYLES: Record<OtpChallengeMetricTone, string> = {
  default: 'text-[var(--foreground)]',
  success: 'text-emerald-600 dark:text-emerald-400',
  warning: 'text-amber-600 dark:text-amber-400',
  danger: 'text-red-600 dark:text-red-400',
};

export function OtpChallengeMetricCard({
  label,
  value,
  description,
  icon,
  tone = 'default',
  className,
}: OtpChallengeMetricCardProps) {
  return (
    <article
      className={cn(
        'min-w-0 rounded-[var(--radius-lg)] border p-4 shadow-sm sm:p-5',
        TONE_STYLES[tone],
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-medium text-[var(--foreground-muted)]">
          {label}
        </p>

        {icon ? (
          <span
            className="shrink-0 text-[var(--foreground-muted)]"
            aria-hidden="true"
          >
            {icon}
          </span>
        ) : null}
      </div>

      <p
        className={cn(
          'mt-3 text-2xl font-semibold tracking-tight sm:text-3xl',
          VALUE_TONE_STYLES[tone],
        )}
      >
        {value}
      </p>

      {description ? (
        <p className="mt-1 text-xs leading-5 text-[var(--foreground-muted)]">
          {description}
        </p>
      ) : null}
    </article>
  );
}
