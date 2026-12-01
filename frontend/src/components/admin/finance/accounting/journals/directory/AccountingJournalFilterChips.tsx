import { Button } from '@/components/ui';

export interface AccountingJournalActiveFilter {
  readonly key: 'status' | 'from' | 'to';
  readonly label: string;
  readonly value: string;
}

interface Props {
  readonly filters: readonly AccountingJournalActiveFilter[];
  readonly onRemove: (key: AccountingJournalActiveFilter['key']) => void;
  readonly onClearAll: () => void;
}

export function AccountingJournalFilterChips({
  filters,
  onRemove,
  onClearAll,
}: Props) {
  if (filters.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2">
      {filters.map((filter) => (
        <button
          key={filter.key}
          type="button"
          onClick={() => onRemove(filter.key)}
          className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-3 py-1 text-xs text-[var(--foreground)] hover:bg-[var(--background-subtle)]"
          aria-label={`Remove ${filter.label} filter`}
        >
          <span>
            {filter.label}: {filter.value}
          </span>
          <span aria-hidden="true">×</span>
        </button>
      ))}

      <Button variant="ghost" size="sm" onClick={onClearAll}>
        Clear all
      </Button>
    </div>
  );
}