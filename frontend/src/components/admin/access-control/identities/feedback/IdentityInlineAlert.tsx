import type { ReactNode } from 'react';

import { cn } from '@/foundation/utils/cn';

export type IdentityInlineAlertVariant =
  | 'success'
  | 'error'
  | 'warning'
  | 'info';

export interface IdentityInlineAlertProps {
  variant?: IdentityInlineAlertVariant;
  title?: string;
  children: ReactNode;
  className?: string;
}

const VARIANT_CLASSES: Record<
  IdentityInlineAlertVariant,
  string
> = {
  success:
    'border-[var(--success)]/30 bg-[var(--success-soft)] text-[var(--success)]',
  error:
    'border-[var(--danger)]/30 bg-[var(--danger-soft)] text-[var(--danger)]',
  warning:
    'border-[var(--warning)]/30 bg-[var(--warning-soft)] text-[var(--warning)]',
  info:
    'border-[var(--brand)]/30 bg-[var(--brand-soft)] text-[var(--brand)]',
};

export function IdentityInlineAlert({
  variant = 'info',
  title,
  children,
  className,
}: IdentityInlineAlertProps) {
  return (
    <div
      role={variant === 'error' ? 'alert' : 'status'}
      className={cn(
        'rounded-[var(--radius-md)] border p-3',
        'text-sm leading-5',
        VARIANT_CLASSES[variant],
        className,
      )}
    >
      {title && (
        <p className="mb-1 font-semibold">{title}</p>
      )}

      <div>{children}</div>
    </div>
  );
}