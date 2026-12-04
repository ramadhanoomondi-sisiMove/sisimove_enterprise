
import type {
  HTMLAttributes,
  ReactNode,
} from 'react';

import { cn } from '@/foundation/utils/cn';

export interface DevicePageToolbarProps
  extends HTMLAttributes<HTMLDivElement> {
  readonly leadingContent?: ReactNode;
  readonly trailingContent?: ReactNode;
  readonly children?: ReactNode;
  readonly bordered?: boolean;
}

export function DevicePageToolbar({
  leadingContent,
  trailingContent,
  children,
  bordered = true,
  className,
  ...props
}: DevicePageToolbarProps) {
  return (
    <div
      {...props}
      className={cn(
        'flex',
        'flex-col',
        'gap-3',
        'rounded-[var(--radius-lg)]',
        'sm:flex-row',
        'sm:items-center',
        'sm:justify-between',
        bordered &&
          'border border-[var(--border)] bg-[var(--surface)] p-3',
        className,
      )}
    >
      <div className="flex min-w-0 flex-1 flex-wrap items-center gap-3">
        {leadingContent}
        {children}
      </div>

      {trailingContent && (
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {trailingContent}
        </div>
      )}
    </div>
  );
}
