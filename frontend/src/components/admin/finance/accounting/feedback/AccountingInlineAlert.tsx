
import type { ReactNode } from 'react';

export type AccountingInlineAlertTone =
  | 'info'
  | 'success'
  | 'warning'
  | 'danger';

export interface AccountingInlineAlertProps {
  readonly tone?: AccountingInlineAlertTone;
  readonly title?: string;
  readonly description?: string;
  readonly icon?: ReactNode;
  readonly children?: ReactNode;
  readonly action?: ReactNode;
  readonly className?: string;
}

const toneClasses: Record<AccountingInlineAlertTone, string> = {
  info: [
    'border-[var(--border-strong)]',
    'bg-[var(--background-subtle)]',
  ].join(' '),

  success: [
    'border-[var(--success)]',
    'bg-[var(--success-soft)]',
  ].join(' '),

  warning: [
    'border-[var(--warning)]',
    'bg-[var(--warning-soft)]',
  ].join(' '),

  danger: [
    'border-[var(--danger)]',
    'bg-[var(--danger-soft)]',
  ].join(' '),
};

const defaultTitles: Record<AccountingInlineAlertTone, string> = {
  info: 'Information',
  success: 'Completed successfully',
  warning: 'Attention required',
  danger: 'Something went wrong',
};

export function AccountingInlineAlert({
  tone = 'info',
  title,
  description,
  icon,
  children,
  action,
  className,
}: AccountingInlineAlertProps) {
  const isUrgent = tone === 'danger' || tone === 'warning';

  return (
    <div
      role={isUrgent ? 'alert' : 'status'}
      aria-live={isUrgent ? 'assertive' : 'polite'}
      className={[
        'flex items-start gap-3 rounded-[var(--radius-lg)] border p-4',
        toneClasses[tone],
        className,
      ].filter(Boolean).join(' ')}
    >
      {icon ? (
        <span className="mt-0.5 shrink-0 text-[var(--foreground-secondary)]">
          {icon}
        </span>
      ) : null}

      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-[var(--foreground)]">
          {title ?? defaultTitles[tone]}
        </p>

        {description ? (
          <p className="mt-1 text-sm text-[var(--foreground-secondary)]">
            {description}
          </p>
        ) : null}

        {children ? (
          <div className="mt-2 text-sm text-[var(--foreground-secondary)]">
            {children}
          </div>
        ) : null}

        {action ? (
          <div className="mt-3">
            {action}
          </div>
        ) : null}
      </div>
    </div>
  );
}
