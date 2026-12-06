
'use client';

import { Input } from '@/components/ui';
import { cn } from '@/foundation/utils/cn';

export interface RolePermissionSearchProps {
  readonly value: string;
  readonly onChange: (value: string) => void;
  readonly placeholder?: string;
  readonly className?: string;
}

export function RolePermissionSearch({
  value,
  onChange,
  placeholder = 'Search by assignment ID, role ID or permission ID...',
  className,
}: RolePermissionSearchProps) {
  return (
    <div className={cn('w-full min-w-0', className)}>
      <Input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label="Search role permission assignments"
      />
    </div>
  );
}
