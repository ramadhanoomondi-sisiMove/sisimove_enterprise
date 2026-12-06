
'use client';

import { useEffect, useRef, useState } from 'react';

import type {
  AdminIdentity,
} from '@/features/admin/access-control/identities/models';

export type IdentityAction =
  | 'activate'
  | 'suspend'
  | 'close'
  | 'change-email'
  | 'change-phone-number'
  | 'assign-role';

export interface IdentityActionsMenuProps {
  readonly identity: AdminIdentity;
  readonly onAction: (action: IdentityAction) => void;
  readonly disabled?: boolean;
}

const ACTIONS: readonly {
  readonly value: IdentityAction;
  readonly label: string;
}[] = [
  { value: 'activate', label: 'Activate identity' },
  { value: 'suspend', label: 'Suspend identity' },
  { value: 'close', label: 'Close identity' },
  { value: 'change-email', label: 'Change email' },
  { value: 'change-phone-number', label: 'Change phone number' },
  { value: 'assign-role', label: 'Assign role' },
];

export function IdentityActionsMenu({
  identity,
  onAction,
  disabled = false,
}: IdentityActionsMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close the menu when clicking outside it or pressing Escape.
  useEffect(() => {
    if (!isOpen) {
      return;
    }

    function handlePointerDown(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !menuRef.current?.contains(event.target)
      ) {
        setIsOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    }

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  function handleAction(action: IdentityAction) {
    setIsOpen(false);
    onAction(action);
  }

  return (
    <div
      ref={menuRef}
      className="relative inline-block text-left"
    >
      <button
        type="button"
        disabled={disabled}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls="identity-actions-menu"
        onClick={() => setIsOpen((current) => !current)}
        className="inline-flex items-center gap-2 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--foreground)] shadow-sm transition-colors hover:bg-[var(--background-subtle)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
      >
        Actions

        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="none"
          className={`h-4 w-4 transition-transform ${
            isOpen ? 'rotate-180' : ''
          }`}
        >
          <path
            d="m5 7.5 5 5 5-5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {isOpen && (
        <div
          id="identity-actions-menu"
          role="menu"
          aria-label={`Actions for ${identity.email}`}
          className="absolute right-0 z-50 mt-2 w-60 origin-top-right rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-1 shadow-lg"
        >
          {ACTIONS.map((action) => (
            <button
              key={action.value}
              type="button"
              role="menuitem"
              onClick={() => handleAction(action.value)}
              className="block w-full rounded-[var(--radius-md)] px-3 py-2.5 text-left text-sm text-[var(--foreground)] transition-colors hover:bg-[var(--background-subtle)] focus-visible:bg-[var(--background-subtle)] focus-visible:outline-none"
            >
              {action.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
