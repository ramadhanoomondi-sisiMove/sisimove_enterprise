
import type { ReactNode } from 'react';

import { cn } from '@/foundation/utils/cn';

export interface RolePermissionMetricGridProps {
  children: ReactNode;
  className?: string;
}

export function RolePermissionMetricGrid({
  children,
  className,
}: RolePermissionMetricGridProps) {
  return (
    <div
      className={cn(
        'grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4',
        className,
      )}
    >
      {children}
    </div>
  );
}
