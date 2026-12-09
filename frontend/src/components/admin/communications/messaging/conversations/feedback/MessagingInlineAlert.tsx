
import { cn } from '@/foundation/utils/cn';

// =============================================================================
// Types
// =============================================================================

export type MessagingInlineAlertVariant =
  | 'success'
  | 'error'
  | 'warning'
  | 'info';

export interface MessagingInlineAlertProps {
  readonly message: string;
  readonly variant?: MessagingInlineAlertVariant;
  readonly title?: string;
  readonly className?: string;
}

// =============================================================================
// Styles
// =============================================================================

const variantClasses: Record<MessagingInlineAlertVariant, string> = {
  success:
    'border-[var(--success)]/30 bg-[var(--success-soft)] text-[var(--success)]',

  error:
    'border-[var(--danger)]/30 bg-[var(--danger-soft)] text-[var(--danger)]',

  warning:
    'border-[var(--warning)]/30 bg-[var(--warning-soft)] text-[var(--warning)]',

  info:
    'border-[var(--border)] bg-[var(--background-subtle)] text-[var(--foreground-secondary)]',
};

// =============================================================================
// Messaging Inline Alert
// =============================================================================

export function MessagingInlineAlert({
  message,
  variant = 'info',
  title,
  className,
}: MessagingInlineAlertProps) {
  return (
    <div
      role={variant === 'error' ? 'alert' : 'status'}
      className={cn(
        'rounded-lg border px-3 py-2.5 text-sm',
        variantClasses[variant],
        className,
      )}
    >
      {title && (
        <p className="mb-1 font-semibold">
          {title}
        </p>
      )}

      <p>{message}</p>
    </div>
  );
}
