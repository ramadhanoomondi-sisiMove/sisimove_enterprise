
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Confirmation Dialog
 * -----------------------------------------------------------------------------
 *
 * Provides a reusable confirmation dialog for Support operations.
 *
 * Responsibilities:
 *
 * - Request confirmation before consequential Support operations.
 * - Display contextual confirmation information.
 * - Provide confirm and cancel actions.
 * - Support destructive and standard confirmation variants.
 * - Prevent repeated confirmation while an operation is processing.
 * - Reuse the shared application Dialog primitive.
 *
 * Design principles:
 *
 * - Controlled component.
 * - No internal open/close state.
 * - No API calls or business logic.
 * - The consuming component controls the operation and dialog lifecycle.
 * - Reuses the shared Dialog implementation.
 *
 * -------------------------------------------------------------------------- */

import type { ReactNode } from 'react';

import {
  Dialog,
  type DialogSize,
} from '@/components/ui';

// =============================================================================
// Types
// =============================================================================

export type AdminSupportConfirmVariant =
  | 'default'
  | 'danger';

// =============================================================================
// Component Props
// =============================================================================

export interface AdminSupportConfirmDialogProps {
  /**
   * Controls dialog visibility.
   */
  open: boolean;

  /**
   * Called when the dialog requests to open or close.
   */
  onOpenChange: (open: boolean) => void;

  /**
   * Dialog heading.
   */
  title: string;

  /**
   * Optional supporting description.
   */
  description?: string;

  /**
   * Main confirmation message or additional dialog content.
   */
  children?: ReactNode;

  /**
   * Label displayed on the confirmation button.
   */
  confirmLabel?: string;

  /**
   * Label displayed on the cancellation button.
   */
  cancelLabel?: string;

  /**
   * Called when the user confirms the operation.
   */
  onConfirm: () => void;

  /**
   * Controls the confirmation button's visual treatment.
   */
  variant?: AdminSupportConfirmVariant;

  /**
   * Indicates that the confirmation operation is processing.
   */
  isConfirming?: boolean;

  /**
   * Disables the confirmation action.
   */
  confirmDisabled?: boolean;

  /**
   * Controls the dialog's maximum width.
   */
  size?: DialogSize;

  /**
   * Whether backdrop interaction closes the dialog.
   */
  closeOnBackdropClick?: boolean;

  /**
   * Whether Escape closes the dialog.
   */
  closeOnEscape?: boolean;

  /**
   * Optional additional CSS classes.
   */
  className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function AdminSupportConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  children,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  onConfirm,
  variant = 'default',
  isConfirming = false,
  confirmDisabled = false,
  size = 'sm',
  closeOnBackdropClick = true,
  closeOnEscape = true,
  className,
}: AdminSupportConfirmDialogProps) {
  // ---------------------------------------------------------------------------
  // Confirmation State
  // ---------------------------------------------------------------------------

  const isConfirmationDisabled =
    confirmDisabled || isConfirming;

  // ---------------------------------------------------------------------------
  // Footer
  // ---------------------------------------------------------------------------

  const footer = (
    <>
      {/* Cancellation Action */}

      <button
        type="button"
        disabled={isConfirming}
        onClick={() => onOpenChange(false)}
        className={[
          'inline-flex',
          'min-h-10',
          'items-center',
          'justify-center',
          'rounded-[var(--radius-md)]',
          'border',
          'border-[var(--border)]',
          'bg-[var(--surface)]',
          'px-4',
          'text-sm',
          'font-medium',
          'text-[var(--foreground)]',
          'transition-colors',
          'hover:bg-[var(--background-muted)]',
          'focus-visible:outline-2',
          'focus-visible:outline-[var(--brand)]',
          'disabled:cursor-not-allowed',
          'disabled:opacity-60',
        ].join(' ')}
      >
        {cancelLabel}
      </button>

      {/* Confirmation Action */}

      <button
        type="button"
        disabled={isConfirmationDisabled}
        onClick={onConfirm}
        className={[
          'inline-flex',
          'min-h-10',
          'items-center',
          'justify-center',
          'rounded-[var(--radius-md)]',
          'px-4',
          'text-sm',
          'font-medium',
          'transition-colors',
          'focus-visible:outline-2',
          'focus-visible:outline-offset-2',
          'disabled:cursor-not-allowed',
          'disabled:opacity-60',

          variant === 'default'
            ? [
                'bg-[var(--brand)]',
                'text-[var(--brand-foreground)]',
                'hover:bg-[var(--brand-hover)]',
                'focus-visible:outline-[var(--brand)]',
              ].join(' ')
            : [
                'bg-[var(--danger)]',
                'text-white',
                'hover:opacity-90',
                'focus-visible:outline-[var(--danger)]',
              ].join(' '),
        ].join(' ')}
      >
        {isConfirming ? 'Processing...' : confirmLabel}
      </button>
    </>
  );

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      title={title}
      description={description}
      footer={footer}
      size={size}
      closeOnBackdropClick={!isConfirming && closeOnBackdropClick}
      closeOnEscape={!isConfirming && closeOnEscape}
      className={className}
    >
      {/* Confirmation Content */}

      {children}
    </Dialog>
  );
}

// =============================================================================
// Default Export
// =============================================================================

export default AdminSupportConfirmDialog;
