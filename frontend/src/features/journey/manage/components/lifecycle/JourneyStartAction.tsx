
'use client';

export interface JourneyStartActionProps {
  readonly canStart: boolean;
  readonly isStarting?: boolean;
  readonly onStart: () => void;
  readonly disabled?: boolean;
  readonly className?: string;
}

export function JourneyStartAction({
  canStart,
  isStarting = false,
  onStart,
  disabled = false,
  className = '',
}: JourneyStartActionProps) {
  const isDisabled =
    !canStart || isStarting || disabled;

  return (
    <button
      type="button"
      onClick={onStart}
      disabled={isDisabled}
      aria-busy={isStarting}
      className={[
        'inline-flex items-center justify-center gap-2',
        'rounded-md px-4 py-2',
        'text-sm font-medium',
        'bg-primary text-primary-foreground',
        'transition-colors',
        'hover:bg-primary/90',
        'focus-visible:outline-none focus-visible:ring-2',
        'focus-visible:ring-ring focus-visible:ring-offset-2',
        'disabled:pointer-events-none disabled:opacity-50',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {isStarting ? 'Starting…' : 'Start journey'}
    </button>
  );
}
