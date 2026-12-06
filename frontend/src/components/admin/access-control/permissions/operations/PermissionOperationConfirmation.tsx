import type {
  ReactNode,
} from 'react';

export interface PermissionOperationConfirmationProps {
  title: string;
  description: string;
  confirmLabel: string;
  isPending?: boolean;
  confirmVariant?: 'primary' | 'danger';
  onConfirm: () => void;
  onCancel: () => void;
  children?: ReactNode;
}

export function PermissionOperationConfirmation({
  title,
  description,
  confirmLabel,
  isPending = false,
  confirmVariant = 'primary',
  onConfirm,
  onCancel,
  children,
}: PermissionOperationConfirmationProps) {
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
        aria-labelledby="permission-confirmation-title"
        aria-describedby="permission-confirmation-description"
        className="w-full max-w-md space-y-5 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--shadow-lg)]"
      >
        <div className="space-y-2">
          <h2
            id="permission-confirmation-title"
            className="text-lg font-semibold text-[var(--foreground)]"
          >
            {title}
          </h2>

          <p
            id="permission-confirmation-description"
            className="text-sm leading-6 text-[var(--foreground-secondary)]"
          >
            {description}
          </p>
        </div>

        {children}

        <div className="flex flex-wrap justify-end gap-2">
          <button
            type="button"
            disabled={isPending}
            onClick={onCancel}
            className="rounded-[var(--radius-md)] border border-[var(--border)] px-4 py-2 text-sm font-medium text-[var(--foreground)] hover:bg-[var(--background-subtle)] disabled:cursor-not-allowed disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="button"
            disabled={isPending}
            onClick={onConfirm}
            className={[
              'rounded-[var(--radius-md)] px-4 py-2 text-sm font-semibold text-white',
              'disabled:cursor-not-allowed disabled:opacity-50',
              confirmVariant === 'danger'
                ? 'bg-[var(--danger)] hover:opacity-90'
                : 'bg-[var(--brand)] hover:bg-[var(--brand-hover)]',
            ].join(' ')}
          >
            {isPending ? 'Please wait...' : confirmLabel}
          </button>
        </div>
      </section>
    </div>
  );
}