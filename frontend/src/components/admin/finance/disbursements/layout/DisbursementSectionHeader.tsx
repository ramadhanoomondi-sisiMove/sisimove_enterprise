
import type { ReactNode } from 'react';

import { cn } from '@/foundation/utils/cn';

export interface DisbursementSectionHeaderProps {
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}

export function DisbursementSectionHeader({
  title,
  description,
  action,
  className,
}: DisbursementSectionHeaderProps) {
  return (
    <div
      className={cn(
        'flex min-w-0 flex-col gap-3',
        'sm:flex-row sm:items-start sm:justify-between',
        className,
      )}
    >
      <div className="min-w-0">
        <h2 className="text-base font-semibold text-[var(--foreground)]">
          {title}
        </h2>

        {description && (
          <p className="mt-1 text-sm leading-5 text-[var(--foreground-muted)]">
            {description}
          </p>
        )}
      </div>

      {action && (
        <div className="flex shrink-0 items-center gap-2">
          {action}
        </div>
      )}
    </div>
  );
}

export default DisbursementSectionHeader;
