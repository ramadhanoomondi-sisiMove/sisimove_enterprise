
'use client';

export interface JourneyPublishActionProps {
  readonly canPublish: boolean;
  readonly isPublishing?: boolean;
  readonly onPublish: () => void;
  readonly disabled?: boolean;
  readonly className?: string;
}

export function JourneyPublishAction({
  canPublish,
  isPublishing = false,
  onPublish,
  disabled = false,
  className = '',
}: JourneyPublishActionProps) {
  const isDisabled =
    !canPublish || isPublishing || disabled;

  return (
    <button
      type="button"
      onClick={onPublish}
      disabled={isDisabled}
      aria-busy={isPublishing}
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
      {isPublishing ? 'Publishing…' : 'Publish journey'}
    </button>
  );
}
