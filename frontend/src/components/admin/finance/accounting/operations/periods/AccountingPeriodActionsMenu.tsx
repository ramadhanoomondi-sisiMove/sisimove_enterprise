'use client';

import { useState } from 'react';

import { Button } from '@/components/ui';

import type { AdminAccountingPeriod } from '@/features/admin/finance/accounting/models/admin-accounting-period.model';

export type AccountingPeriodAction = 'close';

export interface AccountingPeriodActionsMenuProps {
  readonly period: AdminAccountingPeriod;
  readonly onAction: (action: AccountingPeriodAction) => void;
  readonly disabled?: boolean;
}

export function AccountingPeriodActionsMenu({
  period,
  onAction,
  disabled = false,
}: AccountingPeriodActionsMenuProps) {
  const [expanded, setExpanded] = useState(false);

  const actions: {
    action: AccountingPeriodAction;
    label: string;
    available: boolean;
    destructive?: boolean;
  }[] = [
    {
      action: 'close',
      label: 'Close accounting period',
      available: period.canBeClosed,
      destructive: true,
    },
  ];

  const availableActions = actions.filter((item) => item.available);

  if (availableActions.length === 0) return null;

  return (
    <div className="relative inline-block">
      <Button
        variant="outline"
        size="sm"
        disabled={disabled}
        aria-expanded={expanded}
        aria-haspopup="true"
        onClick={() => setExpanded((current) => !current)}
      >
        Period actions
      </Button>

      {expanded && (
        <div
          className="absolute right-0 z-20 mt-2 min-w-56 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] p-1 shadow-lg"
          aria-label="Period actions"
        >
          {availableActions.map((item) => (
            <button
              key={item.action}
              type="button"
              className={[
                'block w-full rounded-md px-3 py-2 text-left text-sm',
                'hover:bg-[var(--background-subtle)]',
                item.destructive
                  ? 'text-[var(--danger)]'
                  : 'text-[var(--foreground)]',
              ].join(' ')}
              onClick={() => {
                setExpanded(false);
                onAction(item.action);
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}