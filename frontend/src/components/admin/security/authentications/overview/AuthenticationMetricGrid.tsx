
import type { ReactNode } from 'react';

import { cn } from '@/foundation/utils/cn';

// =============================================================================
// Types
// =============================================================================

export interface AuthenticationMetricGridProps {
  readonly children: ReactNode;
  readonly columns?: 2 | 3 | 4;
  readonly className?: string;
}

// =============================================================================
// Component
// =============================================================================

const GRID_COLUMNS = {
  2: 'sm:grid-cols-2',
  3: 'sm:grid-cols-2 xl:grid-cols-3',
  4: 'sm:grid-cols-2 xl:grid-cols-4',
} as const;

export function AuthenticationMetricGrid({
  children,
  columns = 4,
  className,
}: AuthenticationMetricGridProps) {
  return (
    <div
      className={cn(
        'grid min-w-0 grid-cols-1 gap-4',
        GRID_COLUMNS[columns],
        className,
      )}
    >
      {children}
    </div>
  );
}

export default AuthenticationMetricGrid;
