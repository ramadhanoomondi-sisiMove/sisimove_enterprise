import { Badge } from '@/components/ui';

export interface DeviceDirectoryHeaderProps {
  readonly totalDevices: number;
  readonly filteredDevices: number;
  readonly activeFilterCount: number;
}

export function DeviceDirectoryHeader({
  totalDevices,
  filteredDevices,
  activeFilterCount,
}: DeviceDirectoryHeaderProps) {
  const isFiltered = activeFilterCount > 0;

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <h2 className="text-lg font-semibold text-[var(--foreground)]">
          Device directory
        </h2>

        <p className="mt-1 text-sm text-[var(--foreground-muted)]">
          View and manage devices associated with this identity.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="outline">
          {isFiltered
            ? `${filteredDevices} of ${totalDevices} devices`
            : `${totalDevices} devices`}
        </Badge>

        {isFiltered && (
          <Badge variant="brand">
            {activeFilterCount} active filters
          </Badge>
        )}
      </div>
    </div>
  );
}