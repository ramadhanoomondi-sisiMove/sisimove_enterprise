
import type { AdminAuthenticationFilters } from '@/features/admin/security/authentications/models';

const AUTHENTICATION_STATUSES = [
  'PENDING',
  'ACTIVE',
  'LOCKED',
  'DISABLED',
] as const;

export interface AuthenticationFiltersProps {
  readonly filters: AdminAuthenticationFilters;
  readonly onChange: (changes: Partial<AdminAuthenticationFilters>) => void;
  readonly onReset: () => void;
}

export function AuthenticationFilters({
  filters,
  onChange,
  onReset,
}: AuthenticationFiltersProps) {
  const updateNumber = (
    key: 'minFailedAuthenticationCount' | 'maxFailedAuthenticationCount',
    value: string,
  ) => {
    onChange({
      [key]: value === '' ? undefined : Number(value),
    });
  };

  return (
    <div className="rounded-lg border border-border bg-card p-4">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-sm font-semibold text-foreground">
          Filters
        </h3>

        <button
          type="button"
          onClick={onReset}
          className="text-sm font-medium text-brand hover:underline"
        >
          Clear filters
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <fieldset className="space-y-2">
          <legend className="text-sm font-medium text-foreground">
            Authentication status
          </legend>

          {AUTHENTICATION_STATUSES.map((status) => {
            const checked = filters.statuses?.includes(status) ?? false;

            return (
              <label
                key={status}
                className="flex items-center gap-2 text-sm text-muted-foreground"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={(event) => {
                    const current = filters.statuses ?? [];

                    const statuses = event.target.checked
                      ? [...current, status]
                      : current.filter((item) => item !== status);

                    onChange({
                      statuses: statuses.length ? statuses : undefined,
                    });
                  }}
                  className="rounded border-border"
                />
                {status}
              </label>
            );
          })}
        </fieldset>

        <div className="space-y-3">
          <label className="flex items-center gap-2 text-sm text-foreground">
            <input
              type="checkbox"
              checked={filters.passwordMustChange === true}
              onChange={(event) =>
                onChange({
                  passwordMustChange: event.target.checked
                    ? true
                    : undefined,
                })
              }
              className="rounded border-border"
            />
            Password change required
          </label>

          <div className="space-y-1">
            <label
              htmlFor="authentication-created-from"
              className="block text-sm font-medium text-foreground"
            >
              Created from
            </label>
            <input
              id="authentication-created-from"
              type="date"
              value={filters.createdAtFrom ?? ''}
              onChange={(event) =>
                onChange({
                  createdAtFrom: event.target.value || undefined,
                })
              }
              className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
            />
          </div>

          <div className="space-y-1">
            <label
              htmlFor="authentication-created-to"
              className="block text-sm font-medium text-foreground"
            >
              Created to
            </label>
            <input
              id="authentication-created-to"
              type="date"
              value={filters.createdAtTo ?? ''}
              onChange={(event) =>
                onChange({
                  createdAtTo: event.target.value || undefined,
                })
              }
              className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div className="space-y-3">
          <div className="space-y-1">
            <label
              htmlFor="authentication-min-failures"
              className="block text-sm font-medium text-foreground"
            >
              Minimum failed attempts
            </label>
            <input
              id="authentication-min-failures"
              type="number"
              min={0}
              value={filters.minimumFailedAuthenticationCount ?? ''}
              onChange={(event) =>
                updateNumber(
                  'minFailedAuthenticationCount',
                  event.target.value,
                )
              }
              className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
            />
          </div>

          <div className="space-y-1">
            <label
              htmlFor="authentication-max-failures"
              className="block text-sm font-medium text-foreground"
            >
              Maximum failed attempts
            </label>
            <input
              id="authentication-max-failures"
              type="number"
              min={0}
              value={filters.maximumFailedAuthenticationCount ?? ''}
              onChange={(event) =>
                updateNumber(
                  'maxFailedAuthenticationCount',
                  event.target.value,
                )
              }
              className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
