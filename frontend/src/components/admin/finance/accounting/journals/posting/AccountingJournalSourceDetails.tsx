import { AccountingPublicId } from '../../shared';

import type {
  AdminAccountingJournal,
} from '@/features/admin/finance/accounting/models/admin-accounting-journal.model';

interface Props {
  readonly journal: AdminAccountingJournal;
}

export function AccountingJournalSourceDetails({
  journal,
}: Props) {
  const reference = journal.postingReference;

  return (
    <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
      <h2 className="text-sm font-semibold text-[var(--foreground)]">
        Source details
      </h2>

      {!reference ? (
        <p className="mt-3 text-sm text-[var(--foreground-secondary)]">
          No posting source reference is associated with this journal.
        </p>
      ) : (
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <p className="text-xs text-[var(--foreground-secondary)]">
              Source type
            </p>

            <p className="mt-1 text-sm font-medium text-[var(--foreground)]">
              {reference.sourceType}
            </p>
          </div>

          <div>
            <p className="text-xs text-[var(--foreground-secondary)]">
              Source public ID
            </p>

            <div className="mt-1">
              <AccountingPublicId
                publicId={reference.sourcePublicId}
              />
            </div>
          </div>

          <div className="sm:col-span-2">
            <p className="text-xs text-[var(--foreground-secondary)]">
              Posting reference public ID
            </p>

            <div className="mt-1">
              <AccountingPublicId publicId={reference.publicId} />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}