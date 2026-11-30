'use client';

export interface DisbursementOperationConfirmationProps {
  readonly open: boolean;
  readonly title: string;
  readonly description: string;
  readonly confirmLabel: string;
  readonly destructive?: boolean;
  readonly isSubmitting?: boolean;
  readonly errorMessage?: string;
  readonly onConfirm: () => void;
  readonly onCancel: () => void;
}

export function DisbursementOperationConfirmation({
  open,
  title,
  description,
  confirmLabel,
  destructive = false,
  isSubmitting = false,
  errorMessage,
  onConfirm,
  onCancel,
}: DisbursementOperationConfirmationProps) {
  if (!open) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !isSubmitting) {
          onCancel();
        }
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="disbursement-confirmation-title"
        aria-describedby="disbursement-confirmation-description"
        className="w-full max-w-md rounded-xl border border-border bg-card p-6 shadow-xl"
      >
        <h2
          id="disbursement-confirmation-title"
          className="text-lg font-semibold text-foreground"
        >
          {title}
        </h2>

        <p
          id="disbursement-confirmation-description"
          className="mt-2 text-sm leading-6 text-muted-foreground"
        >
          {description}
        </p>

        {errorMessage ? (
          <p
            role="alert"
            className="mt-4 rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive"
          >
            {errorMessage}
          </p>
        ) : null}

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            disabled={isSubmitting}
            onClick={onCancel}
            className="rounded-lg border border-border px-4 py-2 text-sm font-medium text-foreground hover:bg-muted disabled:opacity-50"
          >
            Keep disbursement
          </button>

          <button
            type="button"
            disabled={isSubmitting}
            onClick={onConfirm}
            className={[
              'rounded-lg px-4 py-2 text-sm font-semibold text-white',
              'disabled:cursor-not-allowed disabled:opacity-50',
              destructive
                ? 'bg-destructive hover:bg-destructive/90'
                : 'bg-primary hover:bg-primary/90',
            ].join(' ')}
          >
            {isSubmitting ? 'Submitting…' : confirmLabel}
          </button>
        </div>
      </section>
    </div>
  );
}