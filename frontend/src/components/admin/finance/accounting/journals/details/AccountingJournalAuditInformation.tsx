import { formatDateTime } from '@/foundation';

import { AccountingPublicId } from '../../shared';

import type {
  AdminAccountingJournal,
} from '@/features/admin/finance/accounting/models/admin-accounting-journal.model';

interface Props {
  readonly journal: AdminAccountingJournal;
}

export function AccountingJournalAuditInformation({ journal }: Props) {
  const reference = journal.postingReference;

  return (
    <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
      <h2 className="text-sm font-semibold text-[var(--foreground)]">
        Audit information
      </h2>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <p className="text-xs text-[var(--foreground-secondary)]">
            Created at
          </p>
          <p className="mt-1 text-sm text-[var(--foreground)]">
            {formatDateTime(journal.createdAt)}
          </p>
        </div>

        <div>
          <p className="text-xs text-[var(--foreground-secondary)]">
            Last updated
          </p>
          <p className="mt-1 text-sm text-[var(--foreground)]">
            {formatDateTime(journal.updatedAt)}
          </p>
        </div>

        {reference && (
          <>
            <div>
              <p className="text-xs text-[var(--foreground-secondary)]">
                Posting reference created
              </p>
              <p className="mt-1 text-sm text-[var(--foreground)]">
                {formatDateTime(reference.createdAt)}
              </p>
            </div>

            <div>
              <p className="text-xs text-[var(--foreground-secondary)]">
                Posting reference updated
              </p>
              <p className="mt-1 text-sm text-[var(--foreground)]">
                {formatDateTime(reference.updatedAt)}
              </p>
            </div>

            <div className="sm:col-span-2">
              <p className="text-xs text-[var(--foreground-secondary)]">
                Posting reference ID
              </p>
              <div className="mt-1">
                <AccountingPublicId publicId={reference.publicId} />
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}