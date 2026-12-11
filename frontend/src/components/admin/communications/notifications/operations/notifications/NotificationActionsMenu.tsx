
'use client';

import { useState } from 'react';

import { Button } from '@/components/ui';

// =============================================================================
// Types
// =============================================================================

export interface NotificationActionsMenuProps {
  readonly onView?: () => void;
  readonly onSend?: () => void;
  readonly onMarkAsRead?: () => void;
  readonly onFail?: () => void;
  readonly onCancel?: () => void;

  readonly isSending?: boolean;
  readonly isMarkingAsRead?: boolean;
  readonly isFailing?: boolean;
  readonly isCancelling?: boolean;

  readonly disabled?: boolean;
  readonly className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function NotificationActionsMenu({
  onView,
  onSend,
  onMarkAsRead,
  onFail,
  onCancel,
  isSending = false,
  isMarkingAsRead = false,
  isFailing = false,
  isCancelling = false,
  disabled = false,
  className,
}: NotificationActionsMenuProps) {
  const [open, setOpen] = useState(false);

  const actions = [
    {
      label: 'View details',
      onClick: onView,
      disabled: false,
      visible: Boolean(onView),
    },
    {
      label: 'Send notification',
      onClick: onSend,
      disabled: isSending,
      visible: Boolean(onSend),
    },
    {
      label: 'Mark as read',
      onClick: onMarkAsRead,
      disabled: isMarkingAsRead,
      visible: Boolean(onMarkAsRead),
    },
    {
      label: 'Mark as failed',
      onClick: onFail,
      disabled: isFailing,
      visible: Boolean(onFail),
    },
    {
      label: 'Cancel notification',
      onClick: onCancel,
      disabled: isCancelling,
      visible: Boolean(onCancel),
    },
  ].filter((action) => action.visible);

  if (actions.length === 0) {
    return null;
  }

  return (
    <div className={['relative inline-flex', className].filter(Boolean).join(' ')}>
      <Button
        type="button"
        variant="ghost"
        size="sm"
        disabled={disabled}
        aria-label="Notification actions"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
      >
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          className="h-5 w-5"
        >
          <circle cx="5" cy="12" r="1.7" />
          <circle cx="12" cy="12" r="1.7" />
          <circle cx="19" cy="12" r="1.7" />
        </svg>
      </Button>

      {open && (
        <>
          <button
            type="button"
            aria-label="Close notification actions"
            className="fixed inset-0 z-40 cursor-default"
            onClick={() => setOpen(false)}
          />

          <div
            role="menu"
            aria-label="Notification actions"
            className="absolute right-0 top-full z-50 mt-1 min-w-48 overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)] p-1 shadow-lg"
          >
            {actions.map((action) => (
              <button
                key={action.label}
                type="button"
                role="menuitem"
                disabled={disabled || action.disabled}
                onClick={() => {
                  setOpen(false);
                  action.onClick?.();
                }}
                className="flex w-full items-center rounded-md px-3 py-2 text-left text-sm text-[var(--foreground)] transition-colors hover:bg-[var(--surface-secondary)] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {action.label}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default NotificationActionsMenu;
