
import type { ReactNode } from 'react';

import {
  Button,
  Card,
  Input,
} from '@/components/ui';

import { cn } from '@/foundation/utils/cn';

// =============================================================================
// Types
// =============================================================================

export interface RecoveryPageToolbarProps {
  readonly searchValue?: string;
  readonly onSearchChange?: (value: string) => void;
  readonly searchPlaceholder?: string;
  readonly filters?: ReactNode;
  readonly actions?: ReactNode;
  readonly resultSummary?: ReactNode;
  readonly onClearSearch?: () => void;
  readonly showClearSearch?: boolean;
  readonly className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function RecoveryPageToolbar({
  searchValue = '',
  onSearchChange,
  searchPlaceholder = 'Search recovery records...',
  filters,
  actions,
  resultSummary,
  onClearSearch,
  showClearSearch = false,
  className,
}: RecoveryPageToolbarProps) {
  const hasSearch = typeof onSearchChange === 'function';

  return (
    <Card
      variant="default"
      padding="md"
      className={cn('min-w-0', className)}
    >
      <div className="flex min-w-0 flex-col gap-4">
        <div className="flex min-w-0 flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex min-w-0 flex-1 flex-col gap-3 sm:flex-row sm:items-center">
            {hasSearch && (
              <div className="w-full min-w-0 sm:max-w-sm">
                <Input
                  aria-label="Search recovery records"
                  type="search"
                  value={searchValue}
                  onChange={(event) =>
                    onSearchChange(event.target.value)
                  }
                  placeholder={searchPlaceholder}
                  leadingContent={
                    <svg
                      viewBox="0 0 20 20"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      className="h-4 w-4"
                      aria-hidden="true"
                    >
                      <circle cx="8.75" cy="8.75" r="5.75" />
                      <path
                        d="m13 13 4 4"
                        strokeLinecap="round"
                      />
                    </svg>
                  }
                />
              </div>
            )}

            {filters && (
              <div className="flex min-w-0 flex-wrap items-center gap-2">
                {filters}
              </div>
            )}
          </div>

          {(actions || (showClearSearch && onClearSearch)) && (
            <div className="flex shrink-0 flex-wrap items-center gap-2">
              {showClearSearch && onClearSearch && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={onClearSearch}
                >
                  Clear search
                </Button>
              )}

              {actions}
            </div>
          )}
        </div>

        {resultSummary && (
          <div className="flex min-w-0 flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-3">
            <div className="text-sm text-[var(--foreground-muted)]">
              {resultSummary}
            </div>
          </div>
        )}
      </div>
    </Card>
  );
}
