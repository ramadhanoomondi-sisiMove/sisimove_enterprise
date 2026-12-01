import Link from 'next/link';

import { Button } from '@/components/ui';

import { ADMIN_ROUTES } from '@/foundation/routing/admin-routes';

import type {
  AdminAccountingJournal,
} from '@/features/admin/finance/accounting/models/admin-accounting-journal.model';

import {
  AccountingJournalLifecyclePanel,
} from './AccountingJournalLifecyclePanel';

import type {
  AccountingJournalLifecycleAction,
} from './AccountingJournalLifecyclePanel';

import { AccountingJournalIdentityPanel } from './AccountingJournalIdentityPanel';
import { AccountingJournalPeriodPanel } from './AccountingJournalPeriodPanel';
import { AccountingJournalBalancePanel } from './AccountingJournalBalancePanel';
import { AccountingJournalEntriesPanel } from './AccountingJournalEntriesPanel';
import { AccountingJournalPostingReferencePanel } from './AccountingJournalPostingReferencePanel';
import { AccountingJournalPostingInformation } from './AccountingJournalPostingInformation';
import { AccountingJournalReversalInformation } from './AccountingJournalReversalInformation';
import { AccountingJournalAuditInformation } from './AccountingJournalAuditInformation';

interface Props {
  readonly journal: AdminAccountingJournal;
  readonly onLifecycleAction: (
    action: AccountingJournalLifecycleAction,
  ) => void;
  readonly actionsDisabled?: boolean;
}

export function AccountingJournalDetailsLayout({
  journal,
  onLifecycleAction,
  actionsDisabled = false,
}: Props) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Link
            href={ADMIN_ROUTES.FINANCE_ACCOUNTING_JOURNALS}
            className="text-sm text-[var(--foreground-secondary)] hover:text-[var(--brand)]"
          >
            ← Accounting journals
          </Link>

          <h1 className="mt-2 text-xl font-semibold text-[var(--foreground)]">
            Journal details
          </h1>

          <p className="mt-1 text-sm text-[var(--foreground-secondary)]">
            Review journal identity, entries, balances and lifecycle information.
          </p>
        </div>

        <Button
          variant="outline"
          onClick={() => window.history.back()}
        >
          Back
        </Button>
      </div>

      <AccountingJournalIdentityPanel journal={journal} />

      <AccountingJournalLifecyclePanel
        journal={journal}
        onAction={onLifecycleAction}
        disabled={actionsDisabled}
      />

      <AccountingJournalPeriodPanel journal={journal} />

      <AccountingJournalBalancePanel journal={journal} />

      <AccountingJournalEntriesPanel journal={journal} />

      <AccountingJournalPostingReferencePanel journal={journal} />

      <AccountingJournalPostingInformation journal={journal} />

      <AccountingJournalReversalInformation journal={journal} />

      <AccountingJournalAuditInformation journal={journal} />
    </div>
  );
}