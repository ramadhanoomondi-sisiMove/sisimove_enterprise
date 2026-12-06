import type {
  HTMLAttributes,
} from 'react';

import { cn } from '@/foundation/utils/cn';

export type PermissionInlineAlertVariant =
  | 'success'
  | 'error'
  | 'warning'
  | 'info';

export interface PermissionInlineAlertProps
  extends HTMLAttributes<HTMLDivElement> {
  variant?: PermissionInlineAlertVariant;
  title?: string;
  message: string;
}

const variantClasses: Record<
  PermissionInlineAlertVariant,
  string
> = {
  success:
    'border-[var(--success)] bg-[var(--success-soft)] text-[var(--foreground)]',
  error:
    'border-[var(--danger)] bg-[var(--danger-soft)] text-[var(--foreground)]',
  warning:
    'border-[var(--warning)] bg-[var(--warning-soft)] text-[var(--foreground)]',
  info:
    'border-[var(--border)] bg-[var(--background-subtle)] text-[var(--foreground)]',
};

export function PermissionInlineAlert({
  variant = 'info',
  title,
  message,
  className,
  ...props
}: PermissionInlineAlertProps) {
  return (
    <div
      {...props}
      role={variant === 'error' ? 'alert' : 'status'}
      className={cn(
        'rounded-[var(--radius-md)] border p-3',
        variantClasses[variant],
        className,
      )}
    >
      {title ? (
        <p className="text-sm font-semibold">
          {title}
        </p>
      ) : null}

      <p className="text-sm leading-5">
        {message}
      </p>
    </div>
  );
}