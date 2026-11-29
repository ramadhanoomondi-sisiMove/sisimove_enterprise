// -----------------------------------------------------------------------------
// sisiMove Admin — Settlement Control Center Header
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Introduce the financial settlements control center.
// - Display the page title and supporting description.
// - Provide a slot for page-level actions.
//
// Architecture:
// - Presentation-only component.
// - Action behavior belongs to the consuming page.
// -----------------------------------------------------------------------------

import type {
  HTMLAttributes,
  ReactNode,
} from 'react';

import { cn } from '@/foundation/utils/cn';

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

export interface SettlementControlCenterHeaderProps
  extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  readonly title?: string;
  readonly description?: string;
  readonly actions?: ReactNode;
}

// -----------------------------------------------------------------------------
// Settlement Control Center Header
// -----------------------------------------------------------------------------

export function SettlementControlCenterHeader({
  title = 'Financial Settlements',
  description = 'Monitor and manage settlement processing and allocation activity.',
  actions,
  className,
  ...props
}: SettlementControlCenterHeaderProps) {
  return (
    <header
      {...props}
      className={cn(
        'flex',
        'flex-col',
        'gap-4',
        'sm:flex-row',
        'sm:items-start',
        'sm:justify-between',
        className,
      )}
    >
      <div className="min-w-0">
        <h1 className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">
          {title}
        </h1>

        {description && (
          <p className="mt-1 max-w-2xl text-sm leading-6 text-[var(--foreground-muted)]">
            {description}
          </p>
        )}
      </div>

      {actions && (
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {actions}
        </div>
      )}
    </header>
  );
}