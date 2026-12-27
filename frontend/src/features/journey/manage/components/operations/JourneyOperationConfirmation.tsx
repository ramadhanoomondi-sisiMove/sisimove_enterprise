
'use client';

export interface JourneyOperationConfirmationProps {
  readonly open: boolean;
  readonly title: string;
  readonly description: string;
  readonly confirmLabel: string;
  readonly cancelLabel?: string;
  readonly isLoading?: boolean;
  readonly isDestructive?: boolean;
  readonly onConfirm: () => void;
  readonly onCancel: () => void;
}

export function JourneyOperationConfirmation({
  open,
  title,
  description,
  confirmLabel,
  cancelLabel = 'Go back',
  isLoading = false,
  isDestructive = false,
  onConfirm,
  onCancel,
}: JourneyOperationConfirmationProps) {
  if (!open) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !isLoading) {
          onCancel();
        }
      }}
    >
      <section
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="journey-operation-confirmation-title"
        aria-describedby="journey-operation-confirmation-description"
        className="w-full max-w-md rounded-lg border border-border bg-card p-5 shadow-xl"
      >
        <h2
          id="journey-operation-confirmation-title"
          className="text-base font-semibold text-foreground"
        >
          {title}
        </h2>

        <p
          id="journey-operation-confirmation-description"
          className="mt-2 text-sm leading-6 text-muted-foreground"
        >
          {description}
        </p>

        <div className="mt-6 flex flex-wrap justify-end gap-2">
          <button
            type="button"
            onClick={onCancel}
            disabled={isLoading}
            className="rounded-md border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted disabled:pointer-events-none disabled:opacity-50"
          >
            {cancelLabel}
          </button>

          <button
            type="button"
            onClick={onConfirm}
            disabled={isLoading}
            aria-busy={isLoading}
            className={[
              'rounded-md px-4 py-2 text-sm font-medium',
              'transition-colors disabled:pointer-events-none disabled:opacity-50',
              isDestructive
                ? 'bg-destructive text-destructive-foreground hover:bg-destructive/90'
                : 'bg-primary text-primary-foreground hover:bg-primary/90',
            ].join(' ')}
          >
            {isLoading ? 'Please wait…' : confirmLabel}
          </button>
        </div>
      </section>
    </div>
  );
}
