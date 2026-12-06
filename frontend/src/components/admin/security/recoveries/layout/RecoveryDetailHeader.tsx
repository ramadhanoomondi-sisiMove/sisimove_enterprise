
import Link from 'next/link';
import type { ReactNode } from 'react';

import { Badge } from '@/components/ui';

import { ADMIN_ROUTES } from '@/foundation/routing/admin-routes';
import { cn } from '@/foundation/utils/cn';

import type { AdminRecovery } from '@/features/admin/security/recoveries/models';

import {
  RecoveryDate,
  RecoveryExpiryIndicator,
  RecoveryIdentityReference,
  RecoveryPublicId,
  RecoveryStatusBadge,
  RecoveryTypeBadge,
  RecoveryUsabilityBadge,
} from '../shared';

// =============================================================================
// Types
// =============================================================================

export interface RecoveryDetailHeaderProps {
  readonly recovery: AdminRecovery;
  readonly actions?: ReactNode;
  readonly className?: string;
  readonly showIdentityReference?: boolean;
}

// =============================================================================
// Component
// =============================================================================

export function RecoveryDetailHeader({
  recovery,
  actions,
  className,
  showIdentityReference = true,
}: RecoveryDetailHeaderProps) {
  return (
    <header
      className={cn(
        'flex min-w-0 flex-col gap-5',
        className,
      )}
    >
      {/* Back navigation */}

      <div>
        <Link
          href={ADMIN_ROUTES.RECOVERIES}
          className={cn(
            'inline-flex items-center gap-2',
            'text-sm font-medium',
            'text-[var(--foreground-muted)]',
            'transition-colors',
            'hover:text-[var(--brand)]',
            'focus-visible:outline-2',
            'focus-visible:outline-[var(--brand)]',
            'focus-visible:outline-offset-2',
          )}
        >
          <svg
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            className="h-4 w-4"
            aria-hidden="true"
          >
            <path
              d="M12.5 4.5 7 10l5.5 5.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <span>All recoveries</span>
        </Link>
      </div>

      {/* Main heading */}

      <div className="flex min-w-0 flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <RecoveryStatusBadge status={recovery.status} />
            <RecoveryTypeBadge type={recovery.type} />
            <RecoveryUsabilityBadge recovery={recovery} />
          </div>

          <h1 className="mt-3 text-xl font-semibold tracking-tight text-[var(--foreground)] sm:text-2xl">
            Recovery details
          </h1>

          <div className="mt-2 flex min-w-0 flex-wrap items-center gap-x-3 gap-y-2 text-sm">
            <span className="text-[var(--foreground-muted)]">
              Recovery reference:
            </span>

            <RecoveryPublicId
              publicId={recovery.publicId}
              truncate
            />
          </div>

          {showIdentityReference && (
            <div className="mt-1 flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1 text-sm">
              <span className="text-[var(--foreground-muted)]">
                Identity reference:
              </span>

              <RecoveryIdentityReference
                identityPublicId={recovery.identityPublicId}
                truncate
              />
            </div>
          )}
        </div>

        {actions && (
          <div className="flex shrink-0 flex-wrap items-center gap-2 sm:justify-end">
            {actions}
          </div>
        )}
      </div>

      {/* Key dates and expiry information */}

      <div className="flex min-w-0 flex-wrap items-center gap-x-5 gap-y-3 border-t border-[var(--border-subtle)] pt-4">
        <div className="flex flex-col gap-1">
          <span className="text-xs text-[var(--foreground-muted)]">
            Requested
          </span>

          <span className="text-sm font-medium text-[var(--foreground)]">
            <RecoveryDate
              value={recovery.requestedAt}
              format="datetime"
            />
          </span>
        </div>

        <div className="flex flex-col gap-1">
          <span className="text-xs text-[var(--foreground-muted)]">
            Expires
          </span>

          <span className="text-sm font-medium text-[var(--foreground)]">
            <RecoveryDate
              value={recovery.expiresAt}
              format="datetime"
            />
          </span>
        </div>

        <div className="flex flex-col gap-1">
          <span className="text-xs text-[var(--foreground-muted)]">
            Expiry evaluation
          </span>

          <RecoveryExpiryIndicator recovery={recovery} />
        </div>

        {recovery.completedAt && (
          <div className="flex flex-col gap-1">
            <span className="text-xs text-[var(--foreground-muted)]">
              Completed
            </span>

            <span className="text-sm font-medium text-[var(--foreground)]">
              <RecoveryDate
                value={recovery.completedAt}
                format="datetime"
              />
            </span>
          </div>
        )}

        {recovery.cancelledAt && (
          <div className="flex flex-col gap-1">
            <span className="text-xs text-[var(--foreground-muted)]">
              Cancelled
            </span>

            <span className="text-sm font-medium text-[var(--foreground)]">
              <RecoveryDate
                value={recovery.cancelledAt}
                format="datetime"
              />
            </span>
          </div>
        )}

        <div className="flex flex-col gap-1">
          <span className="text-xs text-[var(--foreground-muted)]">
            Recovery token
          </span>

          <Badge
            variant={recovery.hasRecoveryToken ? 'success' : 'default'}
            size="sm"
          >
            {recovery.hasRecoveryToken ? 'Present' : 'Absent'}
          </Badge>
        </div>
      </div>
    </header>
  );
}
