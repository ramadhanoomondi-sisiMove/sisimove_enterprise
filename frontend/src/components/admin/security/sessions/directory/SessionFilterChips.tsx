import { Badge } from '@/components/ui';

import type {
  AdminSessionFilters,
} from '@/features/admin/security/sessions/models/admin-session-filters.model';

export interface SessionFilterChipsProps {
  readonly filters: AdminSessionFilters;
  readonly onChange: (
    updates: Partial<AdminSessionFilters>,
  ) => void;
}

interface FilterChip {
  readonly id: string;
  readonly label: string;
  readonly clear: Partial<AdminSessionFilters>;
}

export function SessionFilterChips({
  filters,
  onChange,
}: SessionFilterChipsProps) {
  const chips: FilterChip[] = [];

  if (filters.status !== 'ALL') {
    chips.push({
      id: 'status',
      label: `Status: ${filters.status}`,
      clear: { status: 'ALL' },
    });
  }

  if (filters.identityPublicId) {
    chips.push({
      id: 'identity',
      label: `Identity: ${filters.identityPublicId}`,
      clear: { identityPublicId: '' },
    });
  }

  if (filters.devicePublicId) {
    chips.push({
      id: 'device',
      label: `Device: ${filters.devicePublicId}`,
      clear: { devicePublicId: '' },
    });
  }

  if (filters.countryCode) {
    chips.push({
      id: 'country',
      label: `Country: ${filters.countryCode}`,
      clear: { countryCode: '' },
    });
  }

  if (filters.city) {
    chips.push({
      id: 'city',
      label: `City: ${filters.city}`,
      clear: { city: '' },
    });
  }

  if (filters.fromDate) {
    chips.push({
      id: 'from',
      label: `From: ${filters.fromDate}`,
      clear: { fromDate: '' },
    });
  }

  if (filters.toDate) {
    chips.push({
      id: 'to',
      label: `To: ${filters.toDate}`,
      clear: { toDate: '' },
    });
  }

  if (filters.search) {
    chips.push({
      id: 'search',
      label: `Search: ${filters.search}`,
      clear: { search: '' },
    });
  }

  if (chips.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-xs font-medium text-[var(--foreground-muted)]">
        Active filters
      </span>

      {chips.map((chip) => (
        <button
          key={chip.id}
          type="button"
          onClick={() => onChange(chip.clear)}
          aria-label={`Remove ${chip.label} filter`}
          className="inline-flex items-center gap-1.5 rounded-full focus-visible:outline-2 focus-visible:outline-[var(--brand)] focus-visible:outline-offset-2"
        >
          <Badge variant="brand" size="sm">
            {chip.label}
            <span aria-hidden="true" className="ml-1">
              ×
            </span>
          </Badge>
        </button>
      ))}
    </div>
  );
}