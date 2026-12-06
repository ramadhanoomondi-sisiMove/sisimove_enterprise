import { Button } from '@/components/ui';

export interface IdentityDirectoryHeaderProps {
  readonly totalItems: number;
  readonly onRefresh?: () => void;
  readonly isRefreshing?: boolean;
}

export function IdentityDirectoryHeader({
  totalItems,
  onRefresh,
  isRefreshing = false,
}: IdentityDirectoryHeaderProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 className="text-lg font-semibold text-[var(--foreground)]">
          Identity directory
        </h2>
        <p className="mt-1 text-sm text-[var(--foreground-secondary)]">
          Browse and manage registered identities.
        </p>
        <p className="mt-1 text-xs text-[var(--foreground-muted)]">
          {totalItems.toLocaleString()} matching identities
        </p>
      </div>

      {onRefresh && (
        <Button
          type="button"
          variant="outline"
          size="sm"
          loading={isRefreshing}
          onClick={onRefresh}
        >
          Refresh
        </Button>
      )}
    </div>
  );
}