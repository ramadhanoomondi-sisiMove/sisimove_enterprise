'use client';

import { Select } from '@/components/ui';

import {
  AdminDeviceStatusFilter,
  AdminDeviceTrustFilter,
  AdminDeviceTypeFilter,
  type AdminDeviceFilters,
} from '@/features/admin/security/devices/models';

export interface DeviceFiltersProps {
  readonly filters: AdminDeviceFilters;
  readonly onChange: (filters: Partial<AdminDeviceFilters>) => void;
  readonly disabled?: boolean;
}

export function DeviceFilters({
  filters,
  onChange,
  disabled = false,
}: DeviceFiltersProps) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      <Select
        id="device-status-filter"
        label="Status"
        value={filters.status}
        disabled={disabled}
        onChange={(event) =>
          onChange({
            status: event.target.value as AdminDeviceStatusFilter,
          })
        }
        options={[
          { value: AdminDeviceStatusFilter.ALL, label: 'All statuses' },
          { value: AdminDeviceStatusFilter.ACTIVE, label: 'Active' },
          { value: AdminDeviceStatusFilter.REVOKED, label: 'Revoked' },
        ]}
      />

      <Select
        id="device-trust-filter"
        label="Trust level"
        value={filters.trustLevel}
        disabled={disabled}
        onChange={(event) =>
          onChange({
            trustLevel: event.target.value as AdminDeviceTrustFilter,
          })
        }
        options={[
          { value: AdminDeviceTrustFilter.ALL, label: 'All trust levels' },
          { value: AdminDeviceTrustFilter.TRUSTED, label: 'Trusted' },
          { value: AdminDeviceTrustFilter.LOW, label: 'Low trust' },
        ]}
      />

      <Select
        id="device-type-filter"
        label="Device type"
        value={filters.deviceType}
        disabled={disabled}
        onChange={(event) =>
          onChange({
            deviceType: event.target.value as AdminDeviceTypeFilter,
          })
        }
        options={[
          { value: AdminDeviceTypeFilter.ALL, label: 'All device types' },
          { value: AdminDeviceTypeFilter.WEB, label: 'Web' },
          { value: AdminDeviceTypeFilter.MOBILE, label: 'Mobile' },
          { value: AdminDeviceTypeFilter.TABLET, label: 'Tablet' },
          { value: AdminDeviceTypeFilter.DESKTOP, label: 'Desktop' },
          { value: AdminDeviceTypeFilter.UNKNOWN, label: 'Unknown' },
        ]}
      />
    </div>
  );
}