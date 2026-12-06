
import { Select } from '@/components/ui';

import type {
  AdminRoleFilters,
} from '@/features/admin/access-control/roles/models/admin-role-filters.model';

export interface RoleFiltersProps {
  readonly filters: AdminRoleFilters;
  readonly onChange: (filters: AdminRoleFilters) => void;
  readonly className?: string;
}

function toBoolean(value: string): boolean | undefined {
  if (value === '') {
    return undefined;
  }

  return value === 'true';
}

export function RoleFilters({
  filters,
  onChange,
  className,
}: RoleFiltersProps) {
  return (
    <div
      className={className ?? 'grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4'}
    >
      <Select
        id="role-filter-active"
        label="Lifecycle status"
        value={
          filters.isActive === undefined
            ? ''
            : String(filters.isActive)
        }
        options={[
          { value: '', label: 'All statuses' },
          { value: 'true', label: 'Active' },
          { value: 'false', label: 'Inactive' },
        ]}
        onChange={(event) =>
          onChange({
            ...filters,
            isActive: toBoolean(event.target.value),
          })
        }
      />

      <Select
        id="role-filter-system"
        label="Role ownership"
        value={
          filters.isSystem === undefined
            ? ''
            : String(filters.isSystem)
        }
        options={[
          { value: '', label: 'All roles' },
          { value: 'true', label: 'System roles' },
          { value: 'false', label: 'Custom roles' },
        ]}
        onChange={(event) =>
          onChange({
            ...filters,
            isSystem: toBoolean(event.target.value),
          })
        }
      />

      <Select
        id="role-filter-assignable"
        label="Assignment eligibility"
        value={
          filters.assignable === undefined
            ? ''
            : String(filters.assignable)
        }
        options={[
          { value: '', label: 'All roles' },
          { value: 'true', label: 'Assignable' },
          { value: 'false', label: 'Not assignable' },
        ]}
        onChange={(event) =>
          onChange({
            ...filters,
            assignable: toBoolean(event.target.value),
          })
        }
      />

      <Select
        id="role-filter-order"
        label="Ordering"
        value={String(filters.orderByDisplayOrder ?? true)}
        options={[
          { value: 'true', label: 'Display order' },
          { value: 'false', label: 'API default order' },
        ]}
        onChange={(event) =>
          onChange({
            ...filters,
            orderByDisplayOrder: event.target.value === 'true',
          })
        }
      />
    </div>
  );
}
