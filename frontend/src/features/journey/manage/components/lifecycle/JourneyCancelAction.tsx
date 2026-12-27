
'use client';

export interface JourneyCancelActionProps {
  readonly canCancel: boolean;
  readonly isCancelling?: boolean;
  readonly onCancel: () => void;
  readonly disabled?: boolean;
  readonly className?: string;
}

export function JourneyCancelAction({
  canCancel,
  isCancelling = false,
  onCancel,
  disabled = false,
  className = '',
}: JourneyCancelActionProps) {
  const isDisabled =
    !canCancel || isCancelling || disabled;

  return (
    <button
      type="button"
      onClick={onCancel}
      disabled={isDisabled}
      aria-busy={isCancelling}
      className={[
        'inline-flex items-center justify-center gap-2',
        'rounded-md border border-destructive/40',
        'px-4 py-2 text-sm font-medium',
        'text-destructive transition-colors',
        'hover:bg-destructive/10',
        'focus-visible:outline-none focus-visible:ring-2',
        'focus-visible:ring-ring focus-visible:ring-offset-2',
        'disabled:pointer-events-none disabled:opacity-50',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {isCancelling ? 'Cancelling…' : 'Cancel journey'}
    </button>
  );
}
