
'use client';

import type {
  AdminIdentity,
} from '@/features/admin/access-control/identities/models';

import {
  Button,
} from '@/components/ui';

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
  return (
    <details
      className="relative inline-block text-left"
      onToggle={(event) => {
        if (disabled && event.currentTarget.open) {
          event.currentTarget.open = false;
        }
      }}
    >
      <summary
        className={`list-none ${
          disabled
            ? 'cursor-not-allowed'
            : 'cursor-pointer'
        }`}
        aria-disabled={disabled}
      >
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={disabled}
        >
          Actions
        </Button>
      </summary>

      <div
        role="menu"
        aria-label={`Actions for ${identity.email}`}
        className="absolute right-0 z-20 mt-2 min-w-52 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-1 shadow-lg"
      >
        {ACTIONS.map((action) => (
          <button
            key={action.value}
            type="button"
            role="menuitem"
            onClick={(event) => {
              onAction(action.value);

              event.currentTarget
                .closest('details')
                ?.removeAttribute('open');
            }}
            className="block w-full rounded-md px-3 py-2 text-left text-sm text-[var(--foreground)] hover:bg-[var(--background-subtle)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)]"
          >
            {action.label}
          </button>
        ))}
      </div>
    </details>
  );
}
