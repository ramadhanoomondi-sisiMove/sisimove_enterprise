import { Button } from '@/components/ui';

interface Props {
  readonly totalJournals: number;
  readonly onCreateJournal?: () => void;
}

export function AccountingJournalDirectoryHeader({
  totalJournals,
  onCreateJournal,
}: Props) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-xl font-semibold text-[var(--foreground)]">
          Accounting Journals
        </h1>
        <p className="mt-1 text-sm text-[var(--foreground-secondary)]">
          Review and manage accounting journal records.
        </p>
        <p className="mt-1 text-xs text-[var(--foreground-secondary)]">
          {totalJournals} {totalJournals === 1 ? 'journal' : 'journals'}
        </p>
      </div>

      {onCreateJournal && (
        <Button onClick={onCreateJournal}>
          Create journal
        </Button>
      )}
    </div>
  );
}