
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Admin Notification Preference Action Menu
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Provide contextual actions for a notification preference record.
// - Delegate viewing and editing to the parent component.
// - Keep navigation and preference mutation logic outside this component.
// - Allow the Edit action to be omitted when editing is unavailable.
//
// -----------------------------------------------------------------------------

import {
  useId,
  useState,
} from 'react';

import type {
  KeyboardEvent,
} from 'react';

// =============================================================================
// Types
// =============================================================================

export interface NotificationPreferenceActionMenuProps {
  readonly onView: () => void;
  readonly onEdit?: () => void;
  readonly disabled?: boolean;
}

// =============================================================================
// Component
// =============================================================================

export function NotificationPreferenceActionMenu({
  onView,
  onEdit,
  disabled = false,
}: NotificationPreferenceActionMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const menuId = useId();

  // ---------------------------------------------------------------------------
  // Handlers
  // ---------------------------------------------------------------------------

  const handleToggle = () => {
    setIsOpen((current) => !current);
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  const handleView = () => {
    handleClose();
    onView();
  };

  const handleEdit = () => {
    handleClose();
    onEdit?.();
  };

  const handleKeyDown = (
    event: KeyboardEvent<HTMLDivElement>,
  ) => {
    if (event.key === 'Escape') {
      handleClose();
    }
  };

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <div
      className="relative flex items-center justify-end"
      onKeyDown={handleKeyDown}
    >
      {/* Trigger */}
      <button
        type="button"
        disabled={disabled}
        aria-label="Notification preference actions"
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls={menuId}
        onClick={handleToggle}
        className="
          inline-flex h-9 w-9 items-center justify-center
          rounded-lg border border-transparent
          text-[var(--foreground-secondary)]
          transition-colors
          hover:border-[var(--border)]
          hover:bg-[var(--background-subtle)]
          hover:text-[var(--foreground)]
          focus-visible:outline-none
          focus-visible:ring-2
          focus-visible:ring-[var(--primary)]
          disabled:cursor-not-allowed
          disabled:opacity-50
        "
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-5 w-5"
        >
          <circle cx="12" cy="5" r="1.7" />
          <circle cx="12" cy="12" r="1.7" />
          <circle cx="12" cy="19" r="1.7" />
        </svg>
      </button>

      {/* Action Menu */}
      {isOpen && (
        <div
          id={menuId}
          role="menu"
          aria-label="Notification preference actions"
          className="
            absolute right-0 top-full z-30 mt-2
            min-w-48 overflow-hidden
            rounded-xl border border-[var(--border)]
            bg-[var(--surface)]
            p-1.5 shadow-lg
          "
        >
          {/* View Details */}
          <button
            type="button"
            role="menuitem"
            onClick={handleView}
            className="
              flex w-full items-center gap-3
              rounded-lg px-3 py-2.5
              text-left text-sm
              text-[var(--foreground)]
              transition-colors
              hover:bg-[var(--background-subtle)]
              focus-visible:bg-[var(--background-subtle)]
              focus-visible:outline-none
            "
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4 shrink-0 text-[var(--foreground-secondary)]"
            >
              <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
              <circle cx="12" cy="12" r="3" />
            </svg>

            <span>View details</span>
          </button>

          {/* Edit Preferences */}
          {onEdit && (
            <button
              type="button"
              role="menuitem"
              onClick={handleEdit}
              className="
                flex w-full items-center gap-3
                rounded-lg px-3 py-2.5
                text-left text-sm
                text-[var(--foreground)]
                transition-colors
                hover:bg-[var(--background-subtle)]
                focus-visible:bg-[var(--background-subtle)]
                focus-visible:outline-none
              "
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4 shrink-0 text-[var(--foreground-secondary)]"
              >
                <path d="M12 20h9" />
                <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z" />
              </svg>

              <span>Edit preferences</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default NotificationPreferenceActionMenu;
