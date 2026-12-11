
'use client';

import { useState } from 'react';

import { Button } from '@/components/ui';

// =============================================================================
// Types
// =============================================================================

export interface NotificationDeliveryActionsMenuProps {
  readonly onSend?: () => void;
  readonly onDeliver?: () => void;
  readonly onFail?: () => void;
  readonly onCancel?: () => void;

  readonly canSend?: boolean;
  readonly canDeliver?: boolean;
  readonly canFail?: boolean;
  readonly canCancel?: boolean;

  readonly isSending?: boolean;
  readonly isDelivering?: boolean;
  readonly isFailing?: boolean;
  readonly isCancelling?: boolean;

  readonly disabled?: boolean;
}

// =============================================================================
// Component
// =============================================================================

export function NotificationDeliveryActionsMenu({
  onSend,
  onDeliver,
  onFail,
  onCancel,
  canSend = true,
  canDeliver = true,
  canFail = true,
  canCancel = true,
  isSending = false,
  isDelivering = false,
  isFailing = false,
  isCancelling = false,
  disabled = false,
}: NotificationDeliveryActionsMenuProps) {
  const [isOpen, setIsOpen] = useState(false);

  const isPending =
    isSending ||
    isDelivering ||
    isFailing ||
    isCancelling;

  const isDisabled = disabled || isPending;

  const handleAction = (action?: () => void) => {
    if (!action || isDisabled) return;

    setIsOpen(false);
    action();
  };

  return (
    <div className="relative inline-flex">
      <Button
        type="button"
        variant="outline"
        size="sm"
        disabled={disabled}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((current) => !current)}
      >
        Actions
        <span aria-hidden="true" className="ml-2">
          {isOpen ? '▴' : '▾'}
        </span>
      </Button>

      {isOpen && (
        <>
          <button
            type="button"
            aria-label="Close delivery actions menu"
            className="fixed inset-0 z-40 cursor-default"
            onClick={() => setIsOpen(false)}
          />

          <div
            role="menu"
            aria-label="Notification delivery actions"
            className="absolute right-0 top-full z-50 mt-2 min-w-48 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-1 shadow-lg"
          >
            {onSend && canSend && (
              <button
                type="button"
                role="menuitem"
                disabled={isDisabled}
                onClick={() => handleAction(onSend)}
                className="flex w-full items-center rounded-md px-3 py-2 text-left text-sm text-[var(--foreground)] hover:bg-[var(--surface-secondary)] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isSending ? 'Sending...' : 'Send'}
              </button>
            )}

            {onDeliver && canDeliver && (
              <button
                type="button"
                role="menuitem"
                disabled={isDisabled}
                onClick={() => handleAction(onDeliver)}
                className="flex w-full items-center rounded-md px-3 py-2 text-left text-sm text-[var(--foreground)] hover:bg-[var(--surface-secondary)] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isDelivering
                  ? 'Marking as delivered...'
                  : 'Mark as delivered'}
              </button>
            )}

            {onFail && canFail && (
              <button
                type="button"
                role="menuitem"
                disabled={isDisabled}
                onClick={() => handleAction(onFail)}
                className="flex w-full items-center rounded-md px-3 py-2 text-left text-sm text-[var(--danger)] hover:bg-[var(--surface-secondary)] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isFailing ? 'Marking as failed...' : 'Mark as failed'}
              </button>
            )}

            {onCancel && canCancel && (
              <button
                type="button"
                role="menuitem"
                disabled={isDisabled}
                onClick={() => handleAction(onCancel)}
                className="flex w-full items-center rounded-md px-3 py-2 text-left text-sm text-[var(--danger)] hover:bg-[var(--surface-secondary)] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isCancelling ? 'Cancelling...' : 'Cancel delivery'}
              </button>
            )}

            {!onSend && !onDeliver && !onFail && !onCancel && (
              <p className="px-3 py-2 text-sm text-[var(--foreground-secondary)]">
                No actions available.
              </p>
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default NotificationDeliveryActionsMenu;
