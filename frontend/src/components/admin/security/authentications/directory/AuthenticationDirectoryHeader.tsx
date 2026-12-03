
import { Card } from '@/components/ui';

import { AuthenticationSectionHeader } from '../layout/AuthenticationSectionHeader';

export interface AuthenticationDirectoryHeaderProps {
  readonly totalCount: number;
  readonly loadedCount: number;
  readonly requestedCount: number;
  readonly isFetching?: boolean;
  readonly hasPartialErrors?: boolean;
}

export function AuthenticationDirectoryHeader({
  totalCount,
  loadedCount,
  requestedCount,
  isFetching = false,
  hasPartialErrors = false,
}: AuthenticationDirectoryHeaderProps) {
  return (
    <div className="space-y-3">
      <AuthenticationSectionHeader
        title="Authentication directory"
        description="Review authentication status, password requirements, and account security."
      />

      <Card padding="sm" className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
          <span>
            <strong className="text-foreground">{totalCount}</strong>
            <span className="ml-1 text-muted-foreground">matching records</span>
          </span>

          <span className="text-muted-foreground">
            {loadedCount} of {requestedCount} requested records loaded
          </span>
        </div>

        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          {isFetching && <span>Refreshing...</span>}
          {hasPartialErrors && (
            <span className="text-amber-700">
              Partial results
            </span>
          )}
        </div>
      </Card>
    </div>
  );
}
