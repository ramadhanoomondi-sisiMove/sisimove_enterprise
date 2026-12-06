
'use client';

import { Select } from '@/components/ui';

export type RolePermissionFilterValue = 'ALL' | 'ROLE' | 'PERMISSION';

export interface RolePermissionFiltersProps {
  readonly value: RolePermissionFilterValue;
  readonly onChange: (value: RolePermissionFilterValue) => void;
}

export function RolePermissionFilters({
  value,
  onChange,
}: RolePermissionFiltersProps) {
  return (
    <Select
      value={value}
      onChange={(nextValue) => {
        onChange(nextValue as unknown as RolePermissionFilterValue);
      }}
      aria-label="Filter role permission assignments"
      options={[
        { label: 'All assignments', value: 'ALL' },
        { label: 'Role references', value: 'ROLE' },
        { label: 'Permission references', value: 'PERMISSION' },
      ]}
    />
  );
}
