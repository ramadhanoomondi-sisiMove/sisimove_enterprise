
'use client';

import type { ReactNode } from 'react';

import { cn } from '@/foundation/utils/cn';

export type OtpChallengeInlineAlertVariant =
  | 'success'
  | 'danger'
  | 'warning'
  | 'info';

export interface OtpChallengeInlineAlertProps {
  readonly variant: OtpChallengeInlineAlertVariant;
  readonly title?: string;
  readonly children: ReactNode;
  readonly onDismiss?: () => void;
  readonly className?: string;
}

const variantClasses: Record<OtpChallengeInlineAlertVariant, string> = {
  success:
    'border-[var(--success)]/20 bg-[var(--success-soft)] text-[var(--success)]',
  danger:
    'border-[var(--danger)]/20 bg-[var(--danger-soft)] text-[var(--danger)]',
  warning:
    'border-[var(--warning)]/20 bg-[var(--warning-soft)] text-[var(--warning)]',
  info:
    'border-[var(--border)] bg-[var(--background-muted)] text-[var(--foreground-secondary)]',
};

export function OtpChallengeInlineAlert({
  variant,
  title,
  children,
  onDismiss,
  className,
}: OtpChallengeInlineAlertProps) {
  return (
    <div
      role={variant === 'danger' ? 'alert' : 'status'}
      className={cn(
        'flex items-start justify-between gap-3 rounded-[var(--radius-md)] border p-4',
        variantClasses[variant],
        className,
      )}
    >
      <div className="min-w-0 space-y-1">
        {title && (
          <p className="text-sm font-semibold">
            {title}
          </p>
        )}

        <div className="text-sm leading-5">
          {children}
        </div>
      </div>

      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notification"
          className="shrink-0 rounded p-1 text-current opacity-70 transition-opacity hover:opacity-100 focus-visible:outline-2 focus-visible:outline-current"
        >
          <svg
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            className="h-4 w-4"
            aria-hidden="true"
          >
            <path
              d="M5 5l10 10M15 5 5 15"
              strokeLinecap="round"
            />
          </svg>
        </button>
      )}
    </div>
  );
}
