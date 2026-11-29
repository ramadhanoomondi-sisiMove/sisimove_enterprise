
'use client';

// -----------------------------------------------------------------------------
// sisiMove Admin — Settlement Inline Alert
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Present contextual feedback within settlement interfaces.
// - Support informational, success, warning and danger messages.
// - Provide accessible status and error announcements.
// - Follow the sisiMove design-system semantic color tokens.
//
// Non-responsibilities:
// - No API calls.
// - No mutation handling.
// - No settlement lifecycle decisions.
// - No duplicated generic design-system primitives.
// -----------------------------------------------------------------------------

import type {
  HTMLAttributes,
  ReactNode,
} from 'react';

import { cn } from '@/foundation/utils/cn';

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

export type SettlementInlineAlertVariant =
  | 'info'
  | 'success'
  | 'warning'
  | 'danger';

export interface SettlementInlineAlertProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /**
   * Semantic presentation variant.
   */
  readonly variant?: SettlementInlineAlertVariant;

  /**
   * Optional alert heading.
   */
  readonly title?: string;

  /**
   * Alert message or additional contextual content.
   */
  readonly children: ReactNode;
}

// -----------------------------------------------------------------------------
// Styles
// -----------------------------------------------------------------------------

const variantClasses: Record<
  SettlementInlineAlertVariant,
  string
> = {
  info: [
    'border-[var(--border)]',
    'bg-[var(--background-muted)]',
    'text-[var(--foreground)]',
  ].join(' '),

  success: [
    'border-[var(--success)]/30',
    'bg-[var(--success-soft)]',
    'text-[var(--foreground)]',
  ].join(' '),

  warning: [
    'border-[var(--warning)]/30',
    'bg-[var(--warning-soft)]',
    'text-[var(--foreground)]',
  ].join(' '),

  danger: [
    'border-[var(--danger)]/30',
    'bg-[var(--danger-soft)]',
    'text-[var(--foreground)]',
  ].join(' '),
};

const accentClasses: Record<
  SettlementInlineAlertVariant,
  string
> = {
  info: 'text-[var(--foreground-secondary)]',
  success: 'text-[var(--success)]',
  warning: 'text-[var(--warning)]',
  danger: 'text-[var(--danger)]',
};

// -----------------------------------------------------------------------------
// Component
// -----------------------------------------------------------------------------

export function SettlementInlineAlert({
  variant = 'info',
  title,
  children,
  className,
  ...props
}: SettlementInlineAlertProps) {
  const isUrgent =
    variant === 'warning' ||
    variant === 'danger';

  return (
    <div
      {...props}
      role={isUrgent ? 'alert' : 'status'}
      aria-live={isUrgent ? 'assertive' : 'polite'}
      className={cn(
        'w-full',
        'rounded-[var(--radius-md)]',
        'border',
        'px-4',
        'py-3',
        variantClasses[variant],
        className,
      )}
    >
      {title && (
        <p
          className={cn(
            'text-sm',
            'font-semibold',
            accentClasses[variant],
          )}
        >
          {title}
        </p>
      )}

      <div
        className={cn(
          'text-sm',
          'leading-6',
          title && 'mt-1',
        )}
      >
        {children}
      </div>
    </div>
  );
}
