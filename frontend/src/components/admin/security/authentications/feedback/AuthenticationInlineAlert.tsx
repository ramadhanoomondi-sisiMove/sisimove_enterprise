
'use client';

export type AuthenticationInlineAlertVariant =
  | 'success'
  | 'error'
  | 'warning'
  | 'info';

export interface AuthenticationInlineAlertProps {
  readonly variant: AuthenticationInlineAlertVariant;
  readonly title?: string;
  readonly message: string;
  readonly onDismiss?: () => void;
  readonly className?: string;
}

const VARIANT_CLASSES: Record<
  AuthenticationInlineAlertVariant,
  string
> = {
  success:
    'border-emerald-200 bg-emerald-50 text-emerald-900',
  error:
    'border-destructive/30 bg-destructive/5 text-destructive',
  warning:
    'border-amber-200 bg-amber-50 text-amber-900',
  info:
    'border-blue-200 bg-blue-50 text-blue-900',
};

export function AuthenticationInlineAlert({
  variant,
  title,
  message,
  onDismiss,
  className,
}: AuthenticationInlineAlertProps) {
  return (
    <div
      role={variant === 'error' ? 'alert' : 'status'}
      className={[
        'flex items-start justify-between gap-4 rounded-lg border px-4 py-3',
        VARIANT_CLASSES[variant],
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="min-w-0 space-y-1">
        {title && (
          <p className="text-sm font-semibold">
            {title}
          </p>
        )}

        <p className="text-sm">
          {message}
        </p>
      </div>

      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss alert"
          className="shrink-0 rounded px-2 py-1 text-sm font-medium opacity-80 transition hover:opacity-100"
        >
          Dismiss
        </button>
      )}
    </div>
  );
}
