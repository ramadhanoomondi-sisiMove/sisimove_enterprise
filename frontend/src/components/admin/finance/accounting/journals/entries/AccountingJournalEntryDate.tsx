import { formatDate } from '@/foundation';

interface Props {
  readonly entryDate: string;
}

export function AccountingJournalEntryDate({ entryDate }: Props) {
  return (
    <div>
      <p className="text-xs text-[var(--foreground-secondary)]">
        Entry date
      </p>
      <p className="mt-1 text-sm font-medium text-[var(--foreground)]">
        {formatDate(entryDate)}
      </p>
    </div>
  );
}