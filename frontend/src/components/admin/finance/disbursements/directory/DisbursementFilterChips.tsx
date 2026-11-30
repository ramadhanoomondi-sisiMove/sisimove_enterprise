import { X } from 'lucide-react';

import {
  ADMIN_DISBURSEMENT_DESTINATION_TYPE,
  ADMIN_DISBURSEMENT_STATUS,
  type AdminDisbursementDestinationType,
  type AdminDisbursementStatus,
  type AdminDisbursementFilters,
} from '@/features/admin/finance/disbursements';

interface DisbursementFilterChipsProps {
  readonly filters: AdminDisbursementFilters;
  readonly onChange: (filters: AdminDisbursementFilters) => void;
  readonly onClear: () => void;
}

const STATUS_LABELS: Record<AdminDisbursementStatus, string> = {
  [ADMIN_DISBURSEMENT_STATUS.PENDING]: 'Pending',
  [ADMIN_DISBURSEMENT_STATUS.PROCESSING]: 'Processing',
  [ADMIN_DISBURSEMENT_STATUS.COMPLETED]: 'Completed',
  [ADMIN_DISBURSEMENT_STATUS.FAILED]: 'Failed',
  [ADMIN_DISBURSEMENT_STATUS.CANCELLED]: 'Cancelled',
};

const DESTINATION_LABELS: Record<AdminDisbursementDestinationType, string> = {
  [ADMIN_DISBURSEMENT_DESTINATION_TYPE.MOBILE_MONEY]: 'Mobile money',
  [ADMIN_DISBURSEMENT_DESTINATION_TYPE.BANK_ACCOUNT]: 'Bank account',
  [ADMIN_DISBURSEMENT_DESTINATION_TYPE.OTHER]: 'Other',
};

export function DisbursementFilterChips({
  filters,
  onChange,
  onClear,
}: DisbursementFilterChipsProps) {
  const chips: { key: string; label: string; remove: () => void }[] = [];

  if (filters.search?.trim()) {
    chips.push({
      key: 'search',
      label: `Search: ${filters.search}`,
      remove: () => onChange({ ...filters, search: '' }),
    });
  }

  filters.statuses?.forEach((status) => {
    chips.push({
      key: `status-${status}`,
      label: `Status: ${STATUS_LABELS[status]}`,
      remove: () =>
        onChange({
          ...filters,
          statuses: filters.statuses?.filter((item) => item !== status),
        }),
    });
  });

  filters.destinationTypes?.forEach((type) => {
    chips.push({
      key: `destination-${type}`,
      label: `Destination: ${DESTINATION_LABELS[type]}`,
      remove: () =>
        onChange({
          ...filters,
          destinationTypes: filters.destinationTypes?.filter(
            (item) => item !== type,
          ),
        }),
    });
  });

  if (filters.requestedFrom) {
    chips.push({
      key: 'requested-from',
      label: `From: ${filters.requestedFrom}`,
      remove: () => onChange({ ...filters, requestedFrom: undefined }),
    });
  }

  if (filters.requestedTo) {
    chips.push({
      key: 'requested-to',
      label: `To: ${filters.requestedTo}`,
      remove: () => onChange({ ...filters, requestedTo: undefined }),
    });
  }

  if (!chips.length) return null;

  return (
    <div className="flex flex-wrap items-center gap-2">
      {chips.map((chip) => (
        <span
          key={chip.key}
          className="inline-flex items-center gap-2 rounded-full border bg-muted/40 px-3 py-1 text-xs"
        >
          {chip.label}
          <button
            type="button"
            onClick={chip.remove}
            aria-label={`Remove ${chip.label} filter`}
            className="text-muted-foreground hover:text-foreground"
          >
            <X className="h-3 w-3" />
          </button>
        </span>
      ))}

      <button
        type="button"
        onClick={onClear}
        className="text-xs font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
      >
        Clear all
      </button>
    </div>
  );
}