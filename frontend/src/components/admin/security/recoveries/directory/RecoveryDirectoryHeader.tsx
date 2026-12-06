
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Recovery Directory Header
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Introduce the recovery directory.
// - Display the total number of recovery records.
// - Display the number of records matching current filters.
// - Show the number of active filters.
//
// -----------------------------------------------------------------------------

import {
  Badge,
} from '@/components/ui';

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

export interface RecoveryDirectoryHeaderProps {
  readonly totalRecoveries: number;
  readonly filteredRecoveries: number;
  readonly activeFilterCount: number;
  readonly className?: string;
}

// -----------------------------------------------------------------------------
// Recovery Directory Header
// -----------------------------------------------------------------------------

export function RecoveryDirectoryHeader({
  totalRecoveries,
  filteredRecoveries,
  activeFilterCount,
  className,
}: RecoveryDirectoryHeaderProps) {
  return (
    <header className={className}>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">

        {/* Directory Introduction */}

        <div className="space-y-1">
          <h2 className="text-lg font-semibold tracking-tight text-[var(--foreground)]">
            Recovery directory
          </h2>

          <p className="max-w-2xl text-sm leading-5 text-[var(--foreground-muted)]">
            View and manage account recovery and password reset
            requests across the platform.
          </p>
        </div>

        {/* Directory Metrics */}

        <div className="flex flex-wrap items-center gap-2">

          <Badge variant="outline">
            {totalRecoveries.toLocaleString('en-KE')} total
          </Badge>

          <Badge variant="brand">
            {filteredRecoveries.toLocaleString('en-KE')} matching
          </Badge>

          {activeFilterCount > 0 && (
            <Badge variant="warning">
              {activeFilterCount} active{' '}
              {activeFilterCount === 1 ? 'filter' : 'filters'}
            </Badge>
          )}

        </div>

      </div>
    </header>
  );
}
