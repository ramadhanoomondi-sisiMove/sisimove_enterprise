// -----------------------------------------------------------------------------
// sisiMove Admin — Settlement Section Header
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Introduce a section within a settlement page.
// - Display its title and optional supporting description.
// - Provide a slot for section-level actions.
//
// Architecture:
// - Presentation-only component.
// - Does not determine section visibility or data.
// -----------------------------------------------------------------------------

import type {
  HTMLAttributes,
  ReactNode,
} from 'react';

import { cn } from '@/foundation/utils/cn';

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

export interface SettlementSectionHeaderProps
  extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  readonly title: string;
  readonly description?: string;
  readonly actions?: ReactNode;
}

// -----------------------------------------------------------------------------
// Settlement Section Header
// -----------------------------------------------------------------------------

export function SettlementSectionHeader({
  title,
  description,
  actions,
  className,
  ...props
}: SettlementSectionHeaderProps) {
  return (
    <header
      {...props}
      className={cn(
        'flex',
        'flex-col',
        'gap-3',
        'sm:flex-row',
        'sm:items-start',
        'sm:justify-between',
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

      {actions && (
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {actions}
        </div>
      )}
    </header>
  );
}