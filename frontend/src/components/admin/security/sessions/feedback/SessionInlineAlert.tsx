import type {
  HTMLAttributes,
  ReactNode,
} from 'react';

import { cn } from '@/foundation/utils/cn';

export type SessionInlineAlertVariant =
  | 'info'
  | 'success'
  | 'warning'
  | 'danger';

export interface SessionInlineAlertProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  readonly variant?: SessionInlineAlertVariant;
  readonly title?: string;
  readonly children: ReactNode;
}

const variantClasses: Record<
  SessionInlineAlertVariant,
  string
> = {
  info: 'border-[var(--border)] bg-[var(--background-subtle)] text-[var(--foreground-secondary)]',
  success: 'border-[var(--success)]/30 bg-[var(--success-soft)] text-[var(--success)]',
  warning: 'border-[var(--warning)]/30 bg-[var(--warning-soft)] text-[var(--warning)]',
  danger: 'border-[var(--danger)]/30 bg-[var(--danger-soft)] text-[var(--danger)]',
};

export function SessionInlineAlert({
  variant = 'info',
  title,
  children,
  className,
  ...props
}: SessionInlineAlertProps) {
  return (
    <div
      {...props}
      role={variant === 'danger' ? 'alert' : 'status'}
      className={cn(
        'rounded-[var(--radius-md)] border p-3',
        variantClasses[variant],
        className,
      )}
    >
      {title && (
        <p className="text-sm font-semibold">
          {title}
        </p>
      )}

      <div
        className={cn(
          'text-sm leading-5',
          title && 'mt-1',
        )}
      >
        {children}
      </div>
    </div>
  );
}