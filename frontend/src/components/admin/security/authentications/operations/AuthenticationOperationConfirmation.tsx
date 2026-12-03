
'use client';

import type { ReactNode } from 'react';

export interface AuthenticationOperationConfirmationProps {
  readonly open: boolean;
  readonly title: string;
  readonly description: string;
  readonly children?: ReactNode;
  readonly confirmLabel?: string;
  readonly cancelLabel?: string;
  readonly isPending?: boolean;
  readonly destructive?: boolean;
  readonly showConfirm?: boolean;
  readonly onConfirm?: () => void | Promise<void>;
  readonly onCancel: () => void;
}

export function AuthenticationOperationConfirmation({
  open,
  title,
  description,
  children,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  isPending = false,
  destructive = false,
  showConfirm = true,
  onConfirm,
  onCancel,
}: AuthenticationOperationConfirmationProps) {
  if (!open) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !isPending) {
          onCancel();
        }
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="authentication-operation-title"
        aria-describedby="authentication-operation-description"
        className="w-full max-w-lg rounded-xl border border-border bg-card p-6 shadow-xl"
      >
        <div className="space-y-2">
          <h2
            id="authentication-operation-title"
            className="text-lg font-semibold text-foreground"
          >
            {title}
          </h2>

          <p
            id="authentication-operation-description"
            className="text-sm text-muted-foreground"
          >
            {description}
          </p>
        </div>

        {children && (
          <div className="mt-5">
            {children}
          </div>
        )}

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            disabled={isPending}
            onClick={onCancel}
            className="rounded-md border border-border px-4 py-2 text-sm font-medium text-foreground transition hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50"
          >
            {cancelLabel}
          </button>

          {showConfirm && onConfirm && (
            <button
              type="button"
              disabled={isPending}
              onClick={() => void onConfirm()}
              className={
                destructive
                  ? 'rounded-md bg-destructive px-4 py-2 text-sm font-medium text-destructive-foreground transition hover:bg-destructive/90 disabled:cursor-not-allowed disabled:opacity-50'
                  : 'rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50'
              }
            >
              {isPending ? 'Processing...' : confirmLabel}
            </button>
          )}
        </div>
      </section>
    </div>
  );
}
