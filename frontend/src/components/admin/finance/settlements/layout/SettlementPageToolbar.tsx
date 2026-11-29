// -----------------------------------------------------------------------------
// sisiMove Admin — Settlement Page Toolbar
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Provide a consistent toolbar region for settlement pages.
// - Separate filter and supporting controls from page content.
// - Allow consumers to supply their own controls.
//
// Architecture:
// - Does not own filter state or query behavior.
// - Does not implement domain-specific controls.
// -----------------------------------------------------------------------------

import type {
  HTMLAttributes,
  ReactNode,
} from 'react';

import { cn } from '@/foundation/utils/cn';

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

export interface SettlementPageToolbarProps
  extends HTMLAttributes<HTMLDivElement> {
  readonly filters?: ReactNode;
  readonly actions?: ReactNode;
}

// -----------------------------------------------------------------------------
// Settlement Page Toolbar
// -----------------------------------------------------------------------------

export function SettlementPageToolbar({
  filters,
  actions,
  children,
  className,
  ...props
}: SettlementPageToolbarProps) {
  return (
    <div
      {...props}
      className={cn(
        'flex',
        'flex-col',
        'gap-3',
        'rounded-[var(--radius-lg)]',
        'border',
        'border-[var(--border)]',
        'bg-[var(--surface)]',
        'p-3',
        'sm:p-4',
        className,
      )}
    >
      {(filters || actions) && (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          {filters && (
            <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
              {filters}
            </div>
          )}

          {actions && (
            <div className="flex shrink-0 flex-wrap items-center gap-2">
              {actions}
            </div>
          )}
        </div>
      )}

      {children}
    </div>
  );
}