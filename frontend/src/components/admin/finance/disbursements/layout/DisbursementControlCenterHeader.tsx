
import type { ReactNode } from 'react';
import { WalletCards } from 'lucide-react';

import { cn } from '@/foundation/utils/cn';

export interface DisbursementControlCenterHeaderProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  actions?: ReactNode;
  className?: string;
}

export function DisbursementControlCenterHeader({
  eyebrow = 'FINANCE CONTROL CENTER',
  title = 'Financial Disbursements',
  description = 'Review and manage outgoing financial disbursements across the platform.',
  actions,
  className,
}: DisbursementControlCenterHeaderProps) {
  return (
    <header
      className={cn(
        'flex min-w-0 flex-col justify-between gap-5',
        'border-b border-[var(--border)] pb-6',
        'sm:flex-row sm:items-start',
        className,
      )}
    >
      <div className="flex min-w-0 items-start gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-lg)] bg-[var(--brand-soft)] text-[var(--brand)]">
          <WalletCards aria-hidden="true" className="h-5 w-5" />
        </span>

        <div className="min-w-0 space-y-2">
          {eyebrow && (
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--foreground-muted)]">
              {eyebrow}
            </p>
          )}

          <h1 className="text-2xl font-semibold tracking-tight text-[var(--foreground)] sm:text-3xl">
            {title}
          </h1>

          {description && (
            <p className="max-w-3xl text-sm leading-6 text-[var(--foreground-secondary)]">
              {description}
            </p>
          )}
        </div>
      </div>

      {actions && (
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {actions}
        </div>
      )}
    </header>
  );
}

export default DisbursementControlCenterHeader;
