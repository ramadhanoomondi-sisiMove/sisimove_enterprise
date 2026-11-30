
import type { HTMLAttributes, ReactNode } from 'react';

import { cn } from '@/foundation/utils/cn';

export interface DisbursementPageToolbarProps
  extends HTMLAttributes<HTMLDivElement> {
  leading?: ReactNode;
  actions?: ReactNode;
}

export function DisbursementPageToolbar({
  leading,
  actions,
  className,
  ...props
}: DisbursementPageToolbarProps) {
  return (
    <div
      {...props}
      className={cn(
        'flex min-w-0 flex-col gap-3',
        'sm:flex-row sm:items-center sm:justify-between',
        className,
      )}
    >
      <div className="flex min-w-0 items-center gap-3">
        {leading}
      </div>

      {actions && (
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {actions}
        </div>
      )}
    </div>
  );
}

export default DisbursementPageToolbar;
