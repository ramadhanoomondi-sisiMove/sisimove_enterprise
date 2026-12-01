'use client';

import { useState } from 'react';
import { Button } from '@/components/ui';
import type { AdminAccountingJournal } from '@/features/admin/finance/accounting/models/admin-accounting-journal.model';

export type AccountingJournalAction =
  | 'add-entry'
  | 'add-line'
  | 'post'
  | 'reverse';

export interface AccountingJournalActionsMenuProps {
  readonly journal: AdminAccountingJournal;
  readonly entryId?: string;
  readonly onAction: (action: AccountingJournalAction) => void;
  readonly disabled?: boolean;
}

export function AccountingJournalActionsMenu({
  journal,
  entryId,
  onAction,
  disabled = false,
}: AccountingJournalActionsMenuProps) {
  const [expanded, setExpanded] = useState(false);

  const actions: {
    action: AccountingJournalAction;
    label: string;
    available: boolean;
    destructive?: boolean;
  }[] = [
    {
      action: 'add-entry',
      label: 'Add entry',
      available: journal.isMutable,
    },
    {
      action: 'add-line',
      label: 'Add line to selected entry',
      available: journal.isMutable && Boolean(entryId),
    },
    {
      action: 'post',
      label: 'Post journal',
      available: journal.canBePosted && journal.canPost,
    },
    {
      action: 'reverse',
      label: 'Reverse journal',
      available: journal.canBeReversed,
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
        Journal actions
      </Button>

      {expanded && (
        <div
          className="absolute right-0 z-20 mt-2 min-w-56 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] p-1 shadow-lg"
          aria-label="Journal actions"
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