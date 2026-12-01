
'use client';

// -----------------------------------------------------------------------------
// sisiMove Admin — Disbursement Operation Confirmation
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Display a confirmation dialog for disbursement operations.
// - Present operation title and description.
// - Display validation or backend operation errors.
// - Support destructive and non-destructive confirmations.
// - Prevent dismissal while an operation is submitting.
// - Allow dismissal by clicking outside the dialog.
//
// Architecture:
// - Presentation-only confirmation component.
// - Parent owns operation state and mutation execution.
// - Backend remains authoritative for operation validation.
// - Uses sisiMove frozen global design tokens.
// -----------------------------------------------------------------------------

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
      className={[
        'fixed inset-0 z-[100]',
        'flex items-center justify-center',
        'overflow-y-auto',
        'bg-slate-950/60 backdrop-blur-[2px]',
        'p-4 sm:p-6',
      ].join(' ')}
      onMouseDown={(event) => {
        if (
          event.target === event.currentTarget &&
          !isSubmitting
        ) {
          onCancel();
        }
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="disbursement-confirmation-title"
        aria-describedby="disbursement-confirmation-description"
        aria-busy={isSubmitting}
        className={[
          'relative w-full max-w-lg',
          'max-h-[calc(100dvh-2rem)] overflow-y-auto',
          'rounded-[var(--radius-xl)]',
          'border border-[var(--border)]',
          'bg-[var(--surface)]',
          'p-6 shadow-[var(--shadow-lg)]',
          'sm:p-8',
        ].join(' ')}
        onMouseDown={(event) => {
          event.stopPropagation();
        }}
      >
        {/* ---------------------------------------------------------------- */}
        {/* Dialog Heading                                                   */}
        {/* ---------------------------------------------------------------- */}

        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <div
              className={[
                'mt-0.5 flex size-10 shrink-0 items-center justify-center',
                'rounded-[var(--radius-md)]',
                destructive
                  ? 'bg-[var(--danger-soft)] text-[var(--danger)]'
                  : 'bg-[var(--brand-soft)] text-[var(--brand)]',
              ].join(' ')}
              aria-hidden="true"
            >
              <span className="text-lg font-semibold">
                {destructive ? '!' : '?'}
              </span>
            </div>

            <div className="min-w-0 flex-1 space-y-1">
              <h2
                id="disbursement-confirmation-title"
                className="text-lg font-semibold leading-7 text-[var(--foreground)]"
              >
                {title}
              </h2>

              <p
                id="disbursement-confirmation-description"
                className="text-sm leading-6 text-[var(--foreground-secondary)]"
              >
                {description}
              </p>
            </div>
          </div>
        </div>

        {/* ---------------------------------------------------------------- */}
        {/* Operation Error                                                  */}
        {/* ---------------------------------------------------------------- */}

        {errorMessage ? (
          <div
            role="alert"
            className={[
              'mt-6 rounded-[var(--radius-md)]',
              'border border-[var(--danger)]',
              'bg-[var(--danger-soft)]',
              'p-4',
            ].join(' ')}
          >
            <p className="text-sm font-semibold text-[var(--danger)]">
              Operation unsuccessful
            </p>

            <p className="mt-1 text-sm leading-6 text-[var(--danger)]">
              {errorMessage}
            </p>
          </div>
        ) : null}

        {/* ---------------------------------------------------------------- */}
        {/* Confirmation Actions                                             */}
        {/* ---------------------------------------------------------------- */}

        <div
          className={[
            'mt-8 flex flex-col-reverse gap-3',
            'border-t border-[var(--border-subtle)]',
            'pt-5 sm:flex-row sm:justify-end',
          ].join(' ')}
        >
          <button
            type="button"
            disabled={isSubmitting}
            onClick={onCancel}
            className={[
              'inline-flex min-h-11 items-center justify-center',
              'rounded-[var(--radius-md)]',
              'border border-[var(--border)]',
              'bg-[var(--surface)]',
              'px-5 py-2.5',
              'text-sm font-medium text-[var(--foreground)]',
              'transition-colors',
              'hover:bg-[var(--background-subtle)]',
              'disabled:cursor-not-allowed disabled:opacity-50',
              'focus-visible:outline-2',
              'focus-visible:outline-offset-2',
              'focus-visible:outline-[var(--brand)]',
            ].join(' ')}
          >
            Keep disbursement
          </button>

          <button
            type="button"
            disabled={isSubmitting}
            onClick={onConfirm}
            style={{
              backgroundColor: destructive
                ? 'var(--danger)'
                : 'var(--brand)',
            }}
            className={[
              'inline-flex min-h-11 items-center justify-center',
              'rounded-[var(--radius-md)]',
              'px-5 py-2.5',
              'text-sm font-semibold text-white',
              'transition-all hover:brightness-95',
              'disabled:cursor-not-allowed disabled:opacity-50',
              'focus-visible:outline-2',
              'focus-visible:outline-offset-2',
              'focus-visible:outline-[var(--brand)]',
            ].join(' ')}
          >
            {isSubmitting ? 'Submitting…' : confirmLabel}
          </button>
        </div>
      </section>
    </div>
  );
}
