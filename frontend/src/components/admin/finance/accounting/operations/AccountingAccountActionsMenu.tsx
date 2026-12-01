'use client';

import { useState } from 'react';

import { Button } from '@/components/ui';

import type {
  AdminAccountingAccount,
} from '@/features/admin/finance/accounting/models/admin-accounting-account.model';

export type AccountingAccountAction =
  | 'update'
  | 'activate'
  | 'inactivate'
  | 'close';

export interface AccountingAccountActionsMenuProps {
  readonly account: AdminAccountingAccount;
  readonly onAction: (action: AccountingAccountAction) => void;
  readonly disabled?: boolean;
}

interface AccountActionItem {
  readonly id: AccountingAccountAction;
  readonly label: string;
  readonly destructive?: boolean;
  readonly available: boolean;
}

export function AccountingAccountActionsMenu({
  account,
  onAction,
  disabled = false,
}: AccountingAccountActionsMenuProps) {
  const [expanded, setExpanded] = useState(false);

  const actions: readonly AccountActionItem[] = [
    {
      id: 'update',
      label: 'Edit account',
      available: account.canBeModified,
    },
    {
      id: 'activate',
      label: 'Activate account',
      available: account.canBeActivated,
    },
    {
      id: 'inactivate',
      label: 'Inactivate account',
      available: account.canBeInactivated,
    },
    {
      id: 'close',
      label: 'Close account',
      destructive: true,
      available: account.canBeClosed,
    },
  ];

  const availableActions = actions.filter(
    (action) => action.available,
  );

  if (availableActions.length === 0) {
    return null;
  }

  return (
    <div className="relative inline-flex flex-col items-end">
      <Button
        variant="outline"
        size="sm"
        disabled={disabled}
        aria-expanded={expanded}
        aria-haspopup="true"
        onClick={() => setExpanded((current) => !current)}
      >
        Actions
        <span aria-hidden="true">⌄</span>
      </Button>

      {expanded && (
        <>
          <button
            type="button"
            aria-label="Close account actions"
            className="fixed inset-0 z-10 cursor-default"
            onClick={() => setExpanded(false)}
          />

          <div
            role="menu"
            aria-label={`Actions for account ${account.code}`}
            className="absolute right-0 top-full z-20 mt-2 min-w-48 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] p-1 shadow-[var(--shadow-md)]"
          >
            {availableActions.map((action) => (
              <button
                key={action.id}
                type="button"
                role="menuitem"
                className={[
                  'flex min-h-10 w-full items-center rounded-[var(--radius-sm)] px-3 text-left text-sm transition-colors',
                  action.destructive
                    ? 'text-[var(--danger)] hover:bg-[var(--danger-soft)]'
                    : 'text-[var(--foreground)] hover:bg-[var(--background-subtle)]',
                ].join(' ')}
                onClick={() => {
                  setExpanded(false);
                  onAction(action.id);
                }}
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