
import Link from 'next/link';
import { ArrowLeft, WalletCards } from 'lucide-react';
import type { ReactNode } from 'react';

import { ADMIN_ROUTES } from '@/foundation/routing/admin-routes';
import type { AdminDisbursement } from '@/features/admin/finance/disbursements/models';

import {
  DisbursementAmount,
  DisbursementDate,
  DisbursementDestination,
  DisbursementPublicId,
  DisbursementStatusBadge,
} from '../shared';

import { cn } from '@/foundation/utils/cn';

export interface DisbursementDetailHeaderProps {
  disbursement: AdminDisbursement;
  backHref?: string;
  actions?: ReactNode;
  className?: string;
}

export function DisbursementDetailHeader({
  disbursement,
  backHref = ADMIN_ROUTES.FINANCE_DISBURSEMENTS,
  actions,
  className,
}: DisbursementDetailHeaderProps) {
  return (
    <header
      className={cn(
        'min-w-0 border-b border-[var(--border)] pb-6',
        className,
      )}
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <Link
          href={backHref}
          className={cn(
            'inline-flex min-h-9 items-center justify-center gap-2 rounded-[var(--radius-md)] px-2',
            'text-sm font-medium text-[var(--foreground-secondary)] transition-colors',
            'hover:bg-[var(--background-subtle)] hover:text-[var(--foreground)]',
            'focus-visible:outline-2 focus-visible:outline-[var(--brand)] focus-visible:outline-offset-2',
          )}
        >
          <ArrowLeft aria-hidden="true" className="h-4 w-4" />
          Back to disbursements
        </Link>

        {actions && (
          <div className="flex flex-wrap items-center gap-2">
            {actions}
          </div>
        )}
      </div>

      <div className="flex min-w-0 flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex min-w-0 items-start gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-lg)] bg-[var(--brand-soft)] text-[var(--brand)]">
            <WalletCards aria-hidden="true" className="h-5 w-5" />
          </span>

          <div className="min-w-0 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">
                Financial disbursement
              </h1>

              <DisbursementStatusBadge status={disbursement.status} />
            </div>

            <DisbursementPublicId publicId={disbursement.publicId} />

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[var(--foreground-muted)]">
              <span>
                Requested{' '}
                <DisbursementDate value={disbursement.requestedAt} />
              </span>

              <span>
                Destination:{' '}
                <DisbursementDestination
                  destination={disbursement.destination}
                />
              </span>
            </div>
          </div>
        </div>

        <div className="shrink-0 sm:text-right">
          <DisbursementAmount
            amount={disbursement.amount}
            currency={disbursement.currency}
            className="text-xl font-semibold text-[var(--foreground)]"
          />
          <p className="mt-1 text-xs text-[var(--foreground-muted)]">
            Disbursement amount
          </p>
        </div>
      </div>
    </header>
  );
}

export default DisbursementDetailHeader;
