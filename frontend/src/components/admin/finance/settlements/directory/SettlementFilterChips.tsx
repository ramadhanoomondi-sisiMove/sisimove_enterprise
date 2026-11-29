
import type { AdminSettlementFilters } from '@/features/admin/finance/settlements';

// -----------------------------------------------------------------------------
// sisiMove Admin — Settlement Filter Chips
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Display active directory filters.
// - Allow individual filters to be cleared.
// - Provide a clear-all action.
//
// Architecture:
// - Controlled component.
// - Does not own filter state.
// -----------------------------------------------------------------------------

export interface SettlementFilterChipsProps {
  readonly filters: AdminSettlementFilters;
  readonly onClearSearch: () => void;
  readonly onClearStatus: () => void;
  readonly onClearCurrency: () => void;
  readonly onClearAll: () => void;
  readonly className?: string;
}

export function SettlementFilterChips({
  filters,
  onClearSearch,
  onClearStatus,
  onClearCurrency,
  onClearAll,
  className,
}: SettlementFilterChipsProps) {
  const activeFilters = [
    filters.search?.trim()
      ? {
          id: 'search',
          label: `Search: ${filters.search.trim()}`,
          onClear: onClearSearch,
        }
      : undefined,
    filters.status
      ? {
          id: 'status',
          label: `Status: ${filters.status}`,
          onClear: onClearStatus,
        }
      : undefined,
    filters.currency
      ? {
          id: 'currency',
          label: `Currency: ${filters.currency}`,
          onClear: onClearCurrency,
        }
      : undefined,
  ].filter(
    (filter): filter is NonNullable<typeof filter> =>
      filter !== undefined,
  );

  if (activeFilters.length === 0) {
    return null;
  }

  return (
    <div
      className={[
        'flex flex-wrap items-center gap-2',
        className,
      ].filter(Boolean).join(' ')}
      aria-label="Active settlement filters"
    >
      {activeFilters.map((filter) => (
        <span
          key={filter.id}
          className={[
            'inline-flex items-center gap-2 rounded-full',
            'border border-[var(--border)]',
            'bg-[var(--surface-muted)] px-3 py-1.5',
            'text-xs text-[var(--foreground-secondary)]',
          ].join(' ')}
        >
          {filter.label}

          <button
            type="button"
            onClick={filter.onClear}
            aria-label={`Remove ${filter.label} filter`}
            className="font-semibold text-[var(--foreground-muted)] hover:text-[var(--foreground)]"
          >
            ×
          </button>
        </span>
      ))}

      <button
        type="button"
        onClick={onClearAll}
        className="text-xs font-medium text-[var(--brand)] hover:underline"
      >
        Clear all
      </button>
    </div>
  );
}
