
'use client';

import { Button } from '@/components/ui';

// =============================================================================
// Types
// =============================================================================

export type NotificationInlineAlertVariant =
  | 'success'
  | 'error'
  | 'warning'
  | 'info';

export interface NotificationInlineAlertProps {
  readonly variant?: NotificationInlineAlertVariant;
  readonly title?: string;
  readonly message: string;
  readonly onDismiss?: () => void;
  readonly className?: string;
}

// =============================================================================
// Constants
// =============================================================================

const VARIANT_STYLES: Record<
  NotificationInlineAlertVariant,
  {
    container: string;
    title: string;
    message: string;
    icon: string;
    role: 'alert' | 'status';
  }
> = {
  success: {
    container:
      'border-green-500/30 bg-green-500/5',
    title: 'text-green-700 dark:text-green-400',
    message: 'text-green-700/90 dark:text-green-400/90',
    icon: '✓',
    role: 'status',
  },
  error: {
    container:
      'border-[var(--danger)]/30 bg-[var(--danger)]/5',
    title: 'text-[var(--danger)]',
    message: 'text-[var(--danger)]',
    icon: '!',
    role: 'alert',
  },
  warning: {
    container:
      'border-amber-500/30 bg-amber-500/5',
    title: 'text-amber-700 dark:text-amber-400',
    message: 'text-amber-700/90 dark:text-amber-400/90',
    icon: '!',
    role: 'status',
  },
  info: {
    container:
      'border-[var(--border)] bg-[var(--surface-secondary)]',
    title: 'text-[var(--foreground)]',
    message: 'text-[var(--foreground-secondary)]',
    icon: 'i',
    role: 'status',
  },
};

// =============================================================================
// Component
// =============================================================================

export function NotificationInlineAlert({
  variant = 'info',
  title,
  message,
  onDismiss,
  className = '',
}: NotificationInlineAlertProps) {
  const styles = VARIANT_STYLES[variant];

  return (
    <div
      role={styles.role}
      aria-live={variant === 'error' ? 'assertive' : 'polite'}
      className={[
        'flex items-start gap-3 rounded-lg border p-3',
        styles.container,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <span
        aria-hidden="true"
        className={[
          'flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-bold',
          styles.title,
        ].join(' ')}
      >
        {styles.icon}
      </span>

      <div className="min-w-0 flex-1 space-y-1">
        {title && (
          <p className={`text-sm font-semibold ${styles.title}`}>
            {title}
          </p>
        )}

        <p className={`text-sm ${styles.message}`}>
          {message}
        </p>
      </div>

      {onDismiss && (
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={onDismiss}
          aria-label="Dismiss notification alert"
        >
          Dismiss
        </Button>
      )}
    </div>
  );
}

export default NotificationInlineAlert;
