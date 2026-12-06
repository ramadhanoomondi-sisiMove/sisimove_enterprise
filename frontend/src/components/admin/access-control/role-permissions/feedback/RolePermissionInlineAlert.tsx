
import type { HTMLAttributes, ReactNode } from 'react';

import { cn } from '@/foundation/utils/cn';

export type RolePermissionInlineAlertVariant =
  | 'success'
  | 'error'
  | 'warning'
  | 'info';

export interface RolePermissionInlineAlertProps
  extends HTMLAttributes<HTMLDivElement> {
  readonly variant?: RolePermissionInlineAlertVariant;
  readonly title?: string;
  readonly children: ReactNode;
}

const variantClasses: Record<
  RolePermissionInlineAlertVariant,
  string
> = {
  success: 'border-[var(--success)] bg-[var(--success-soft)]',
  error: 'border-[var(--danger)] bg-[var(--danger-soft)]',
  warning: 'border-[var(--warning)] bg-[var(--warning-soft)]',
  info: 'border-[var(--border-strong)] bg-[var(--background-subtle)]',
};

const titleClasses: Record<
  RolePermissionInlineAlertVariant,
  string
> = {
  success: 'text-[var(--success)]',
  error: 'text-[var(--danger)]',
  warning: 'text-[var(--warning)]',
  info: 'text-[var(--foreground)]',
};

export function RolePermissionInlineAlert({
  variant = 'info',
  title,
  children,
  className,
  ...props
}: RolePermissionInlineAlertProps) {
  return (
    <div
      role={variant === 'error' ? 'alert' : 'status'}
      className={cn(
        'rounded-[var(--radius-md)] border p-3',
        'text-sm leading-5',
        variantClasses[variant],
        className,
      )}
      {...props}
    >
      {title ? (
        <p className={cn('mb-1 font-semibold', titleClasses[variant])}>
          {title}
        </p>
      ) : null}

      <div className="text-[var(--foreground-secondary)]">
        {children}
      </div>
    </div>
  );
}
