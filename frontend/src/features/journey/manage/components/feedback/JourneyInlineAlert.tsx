
import type { ReactNode } from 'react';

export type JourneyInlineAlertVariant =
  | 'info'
  | 'success'
  | 'warning'
  | 'error';

export interface JourneyInlineAlertProps {
  readonly variant?: JourneyInlineAlertVariant;
  readonly title?: string;
  readonly children?: ReactNode;
  readonly className?: string;
  readonly onDismiss?: () => void;
}

const variantStyles: Record<JourneyInlineAlertVariant, string> = {
  info: 'border-blue-200 bg-blue-50 text-blue-900',
  success: 'border-green-200 bg-green-50 text-green-900',
  warning: 'border-amber-200 bg-amber-50 text-amber-900',
  error: 'border-red-200 bg-red-50 text-red-900',
};

const variantLabels: Record<JourneyInlineAlertVariant, string> = {
  info: 'Information',
  success: 'Success',
  warning: 'Warning',
  error: 'Error',
};

export function JourneyInlineAlert({
  variant = 'info',
  title,
  children,
  className = '',
  onDismiss,
}: JourneyInlineAlertProps) {
  return (
    <div
      role={variant === 'error' ? 'alert' : 'status'}
      aria-live={variant === 'error' ? 'assertive' : 'polite'}
      className={[
        'flex items-start gap-3 rounded-lg border p-4',
        variantStyles[variant],
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <span
        aria-hidden="true"
        className="mt-0.5 shrink-0 text-sm font-bold"
      >
        {variant === 'success' && '✓'}
        {variant === 'error' && '✕'}
        {variant === 'warning' && '!'}
        {variant === 'info' && 'i'}
      </span>

      <div className="min-w-0 flex-1">
        {title && (
          <p className="text-sm font-semibold">
            {title}
          </p>
        )}

        {children && (
          <div
            className={[
              'text-sm',
              title ? 'mt-1' : '',
            ]
              .filter(Boolean)
              .join(' ')}
          >
            {children}
          </div>
        )}

        {!title && !children && (
          <p className="text-sm font-medium">
            {variantLabels[variant]}
          </p>
        )}
      </div>

      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss alert"
          className="shrink-0 rounded p-1 text-current opacity-70 transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-current"
        >
          <span aria-hidden="true">×</span>
        </button>
      )}
    </div>
  );
}
