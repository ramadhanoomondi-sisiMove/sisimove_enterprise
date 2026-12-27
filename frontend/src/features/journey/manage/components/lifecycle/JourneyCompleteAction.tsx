
'use client';

export interface JourneyCompleteActionProps {
  readonly canRequestCompletion: boolean;
  readonly canComplete: boolean;
  readonly isRequestingCompletion?: boolean;
  readonly isCompleting?: boolean;
  readonly onRequestCompletion: () => void;
  readonly onComplete: () => void;
  readonly disabled?: boolean;
  readonly className?: string;
}

export function JourneyCompleteAction({
  canRequestCompletion,
  canComplete,
  isRequestingCompletion = false,
  isCompleting = false,
  onRequestCompletion,
  onComplete,
  disabled = false,
  className = '',
}: JourneyCompleteActionProps) {
  const isBusy =
    isRequestingCompletion || isCompleting;

  const baseClassName = [
    'inline-flex items-center justify-center gap-2',
    'rounded-md px-4 py-2',
    'text-sm font-medium transition-colors',
    'focus-visible:outline-none focus-visible:ring-2',
    'focus-visible:ring-ring focus-visible:ring-offset-2',
    'disabled:pointer-events-none disabled:opacity-50',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  if (canComplete) {
    return (
      <button
        type="button"
        onClick={onComplete}
        disabled={disabled || isBusy}
        aria-busy={isCompleting}
        className={[
          baseClassName,
          'bg-primary text-primary-foreground',
          'hover:bg-primary/90',
        ].join(' ')}
      >
        {isCompleting ? 'Completing…' : 'Complete journey'}
      </button>
    );
  }

  if (canRequestCompletion) {
    return (
      <button
        type="button"
        onClick={onRequestCompletion}
        disabled={disabled || isBusy}
        aria-busy={isRequestingCompletion}
        className={[
          baseClassName,
          'bg-primary text-primary-foreground',
          'hover:bg-primary/90',
        ].join(' ')}
      >
        {isRequestingCompletion
          ? 'Requesting completion…'
          : 'Request completion'}
      </button>
    );
  }

  return null;
}
