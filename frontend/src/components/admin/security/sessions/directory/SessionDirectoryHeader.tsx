import { Button } from '@/components/ui';

export interface SessionDirectoryHeaderProps {
  readonly totalItems: number;
  readonly isFetching?: boolean;
  readonly onRefresh: () => void;
}

export function SessionDirectoryHeader({
  totalItems,
  isFetching = false,
  onRefresh,
}: SessionDirectoryHeaderProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 className="text-base font-semibold text-[var(--foreground)]">
          Session directory
        </h2>
        <p className="mt-1 text-sm text-[var(--foreground-muted)]">
          {totalItems.toLocaleString()} sessions found
          {isFetching ? ' · Updating…' : ''}
        </p>
      </div>

      <Button
        variant="outline"
        size="sm"
        onClick={onRefresh}
        loading={isFetching}
      >
        Refresh
      </Button>
    </div>
  );
}