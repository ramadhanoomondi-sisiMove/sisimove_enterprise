import { Badge, Button } from '@/components/ui';

import {
  AdminDeviceStatusFilter,
  AdminDeviceTrustFilter,
  AdminDeviceTypeFilter,
  type AdminDeviceFilters,
} from '@/features/admin/security/devices/models';

export interface DeviceFilterChipsProps {
  readonly filters: AdminDeviceFilters;
  readonly onChange: (filters: Partial<AdminDeviceFilters>) => void;
  readonly onClearAll: () => void;
}

interface FilterChip {
  readonly key: keyof AdminDeviceFilters;
  readonly label: string;
  readonly value: string;
}

export function DeviceFilterChips({
  filters,
  onChange,
  onClearAll,
}: DeviceFilterChipsProps) {
  const chips: FilterChip[] = [];

  if (filters.search.trim()) {
    chips.push({
      key: 'search',
      label: 'Search',
      value: filters.search,
    });
  }

  if (filters.status !== AdminDeviceStatusFilter.ALL) {
    chips.push({
      key: 'status',
      label: 'Status',
      value: filters.status,
    });
  }

  if (filters.trustLevel !== AdminDeviceTrustFilter.ALL) {
    chips.push({
      key: 'trustLevel',
      label: 'Trust',
      value: filters.trustLevel,
    });
  }

  if (filters.deviceType !== AdminDeviceTypeFilter.ALL) {
    chips.push({
      key: 'deviceType',
      label: 'Type',
      value: filters.deviceType,
    });
  }

  if (filters.identityPublicId) {
    chips.push({
      key: 'identityPublicId',
      label: 'Identity',
      value: filters.identityPublicId,
    });
  }

  if (chips.length === 0) {
    return null;
  }

  function removeChip(key: keyof AdminDeviceFilters) {
    switch (key) {
      case 'search':
        onChange({ search: '' });
        break;
      case 'status':
        onChange({ status: AdminDeviceStatusFilter.ALL });
        break;
      case 'trustLevel':
        onChange({ trustLevel: AdminDeviceTrustFilter.ALL });
        break;
      case 'deviceType':
        onChange({ deviceType: AdminDeviceTypeFilter.ALL });
        break;
      case 'identityPublicId':
        onChange({ identityPublicId: undefined });
        break;
      default:
        break;
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-xs font-medium text-[var(--foreground-muted)]">
        Active filters:
      </span>

      {chips.map((chip) => (
        <Badge
          key={chip.key}
          variant="outline"
          className="gap-2"
        >
          <span>
            {chip.label}: {chip.value}
          </span>

          <button
            type="button"
            aria-label={`Remove ${chip.label} filter`}
            onClick={() => removeChip(chip.key)}
            className="font-semibold hover:text-[var(--danger)]"
          >
            ×
          </button>
        </Badge>
      ))}

      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={onClearAll}
      >
        Clear all
      </Button>
    </div>
  );
}