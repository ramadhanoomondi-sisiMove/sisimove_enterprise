
import type { AdminAuthenticationFilters } from '@/features/admin/security/authentications/models';
export interface AuthenticationFilterChipsProps {
  readonly filters: AdminAuthenticationFilters;
  readonly onChange: (changes: Partial<AdminAuthenticationFilters>) => void;
  readonly onClear: () => void;
}

export function AuthenticationFilterChips({
  filters,
  onChange,
  onClear,
}: AuthenticationFilterChipsProps) {
  const chips: Array<{
    key: string;
    label: string;
    remove: () => void;
  }> = [];

  if (filters.search?.trim()) {
    chips.push({
      key: 'search',
      label: `Search: ${filters.search}`,
      remove: () => onChange({ search: undefined }),
    });
  }

  filters.statuses?.forEach((status) => {
    chips.push({
      key: `status-${status}`,
      label: `Status: ${status}`,
      remove: () => {
        const statuses = filters.statuses?.filter(
          (item) => item !== status,
        );

        onChange({
          statuses: statuses?.length ? statuses : undefined,
        });
      },
    });
  });

  if (filters.passwordMustChange === true) {
    chips.push({
      key: 'password-change',
      label: 'Password change required',
      remove: () => onChange({ passwordMustChange: undefined }),
    });
  }

  if (filters.minimumFailedAuthenticationCount !== undefined) {
    chips.push({
      key: 'min-failures',
      label: `Min failures: ${filters.minimumFailedAuthenticationCount}`,
      remove: () =>
        onChange({ minimumFailedAuthenticationCount: undefined }),
    });
  }

  if (filters.maximumFailedAuthenticationCount !== undefined) {
    chips.push({
      key: 'max-failures',
      label: `Max failures: ${filters.maximumFailedAuthenticationCount}`,
      remove: () =>
        onChange({ minimumFailedAuthenticationCount: undefined }),
    });
  }

  if (filters.createdAtFrom) {
    chips.push({
      key: 'created-from',
      label: `Created from: ${filters.createdAtFrom}`,
      remove: () => onChange({ createdAtFrom: undefined }),
    });
  }

  if (filters.createdAtTo) {
    chips.push({
      key: 'created-to',
      label: `Created to: ${filters.createdAtTo}`,
      remove: () => onChange({ createdAtTo: undefined }),
    });
  }

  if (chips.length === 0) {
    return null;
  }

  return (
    <div
      className="flex flex-wrap items-center gap-2"
      aria-label="Active authentication filters"
    >
      {chips.map((chip) => (
        <span
          key={chip.key}
          className="inline-flex items-center gap-2 rounded-full border border-border bg-muted px-3 py-1 text-xs text-foreground"
        >
          {chip.label}

          <button
            type="button"
            onClick={chip.remove}
            aria-label={`Remove ${chip.label} filter`}
            className="font-semibold text-muted-foreground hover:text-foreground"
          >
            ×
          </button>
        </span>
      ))}

      <button
        type="button"
        onClick={onClear}
        className="text-xs font-medium text-brand hover:underline"
      >
        Clear all
      </button>
    </div>
  );
}
