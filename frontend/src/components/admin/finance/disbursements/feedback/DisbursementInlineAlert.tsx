export type DisbursementInlineAlertVariant =
  | 'success'
  | 'error'
  | 'warning'
  | 'info';

export interface DisbursementInlineAlertProps {
  readonly variant: DisbursementInlineAlertVariant;
  readonly title?: string;
  readonly message: string;
  readonly onDismiss?: () => void;
}

const VARIANT_CLASSES: Record<
  DisbursementInlineAlertVariant,
  string
> = {
  success:
    'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400',
  error:
    'border-destructive/30 bg-destructive/10 text-destructive',
  warning:
    'border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-400',
  info:
    'border-blue-500/30 bg-blue-500/10 text-blue-700 dark:text-blue-400',
};

const ROLE_BY_VARIANT: Record<
  DisbursementInlineAlertVariant,
  'status' | 'alert'
> = {
  success: 'status',
  error: 'alert',
  warning: 'status',
  info: 'status',
};

export function DisbursementInlineAlert({
  variant,
  title,
  message,
  onDismiss,
}: DisbursementInlineAlertProps) {
  return (
    <div
      role={ROLE_BY_VARIANT[variant]}
      className={[
        'flex items-start justify-between gap-4 rounded-lg border p-4',
        VARIANT_CLASSES[variant],
      ].join(' ')}
    >
      <div className="min-w-0">
        {title ? (
          <p className="text-sm font-semibold">{title}</p>
        ) : null}

        <p className={title ? 'mt-1 text-sm' : 'text-sm'}>
          {message}
        </p>
      </div>

      {onDismiss ? (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss alert"
          className="shrink-0 rounded-md px-2 py-1 text-sm font-medium hover:bg-black/5 dark:hover:bg-white/10"
        >
          Dismiss
        </button>
      ) : null}
    </div>
  );
}