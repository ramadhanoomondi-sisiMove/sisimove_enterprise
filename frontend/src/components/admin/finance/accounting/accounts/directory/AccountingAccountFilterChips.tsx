import { Button } from '@/components/ui';

export interface AccountingAccountActiveFilter {
  readonly key: string;
  readonly label: string;
  readonly value: string;
}

export interface AccountingAccountFilterChipsProps {
  readonly filters: readonly AccountingAccountActiveFilter[];
  readonly onRemove: (key: string) => void;
  readonly onClearAll: () => void;
}

export function AccountingAccountFilterChips({
  filters,
  onRemove,
  onClearAll,
}: AccountingAccountFilterChipsProps) {
  if (filters.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2">
      {filters.map((filter) => (
        <span
          key={filter.key}
          className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--background-subtle)] px-3 py-1 text-xs text-[var(--foreground)]"
        >
          <span className="text-[var(--foreground-secondary)]">
            {filter.label}:
          </span>
          <span className="font-medium">{filter.value}</span>
          <button
            type="button"
            onClick={() => onRemove(filter.key)}
            className="rounded-full text-[var(--foreground-secondary)] hover:text-[var(--foreground)]"
            aria-label={`Remove ${filter.label} filter`}
          >
            ×
          </button>
        </span>
      ))}

      <Button
        variant="ghost"
        size="sm"
        onClick={onClearAll}
      >
        Clear all
      </Button>
    </div>
  );
}