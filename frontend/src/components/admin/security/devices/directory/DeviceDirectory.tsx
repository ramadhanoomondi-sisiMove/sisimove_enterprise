
'use client';

import { useMemo, useState } from 'react';

import {
  Button,
  ErrorState,
} from '@/components/ui';

import type {
  AdminDevice,
} from '@/features/admin/security/devices/models';

import {
  useAdminDeviceFilters,
  useAdminDevices,
  useAdminDeviceOperations,
} from '@/features/admin/security/devices/hooks';

import { DeviceDirectoryHeader } from './DeviceDirectoryHeader';
import { DeviceFilterChips } from './DeviceFilterChips';
import { DeviceFilters } from './DeviceFilters';
import { DevicePagination } from './DevicePagination';
import { DeviceSearch } from './DeviceSearch';
import { DeviceTable } from './DeviceTable';
import { DeviceTableSkeleton } from './DeviceTableSkeleton';

export interface DeviceDirectoryProps {
  readonly className?: string;
}

const DEFAULT_PAGE_SIZE = 10;

export function DeviceDirectory({
  className,
}: DeviceDirectoryProps) {
  const { devices, query } = useAdminDevices();

  const {
    trustDeviceAsync,
    revokeDeviceAsync,
    isTrustingDevice,
    isRevokingDevice,
  } = useAdminDeviceOperations();

  const {
    filters,
    activeFilterCount,
    hasActiveFilters,
    updateFilters,
    resetFilters,
    applyFilters,
  } = useAdminDeviceFilters();

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);

  const isOperationPending =
    isTrustingDevice || isRevokingDevice;

  // ---------------------------------------------------------------------------
  // Device Operations
  // ---------------------------------------------------------------------------

  async function handleTrust(device: AdminDevice): Promise<unknown> {
    return trustDeviceAsync({
      devicePublicId: device.publicId,
      payload: {
        trustedAt: new Date().toISOString(),
      },
    });
  }

  async function handleRevoke(device: AdminDevice): Promise<unknown> {
    return revokeDeviceAsync({
      devicePublicId: device.publicId,
      payload: {
        revokedAt: new Date().toISOString(),
      },
    });
  }

  // ---------------------------------------------------------------------------
  // Filtering and Pagination
  // ---------------------------------------------------------------------------

  const filteredDevices = useMemo(
    () => applyFilters(devices),
    [applyFilters, devices],
  );

  const totalPages = Math.max(
    1,
    Math.ceil(filteredDevices.length / pageSize),
  );

  const currentPage = Math.min(page, totalPages);

  const paginatedDevices = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;

    return filteredDevices.slice(
      startIndex,
      startIndex + pageSize,
    );
  }, [currentPage, filteredDevices, pageSize]);

  function handleFilterChange(
    changes: Parameters<typeof updateFilters>[0],
  ) {
    updateFilters(changes);
    setPage(1);
  }

  function handleResetFilters() {
    resetFilters();
    setPage(1);
  }

  function handlePageSizeChange(value: number) {
    setPageSize(value);
    setPage(1);
  }

  // ---------------------------------------------------------------------------
  // Error State
  // ---------------------------------------------------------------------------

  if (query.error) {
    return (
      <div className={className}>
        <ErrorState
          title="Unable to load devices"
          description={
            query.error instanceof Error
              ? query.error.message
              : 'An unexpected error occurred while loading the device directory.'
          }
          retryAction={{
            label: 'Retry',
            onClick: () => {
              void query.refetch();
            },
          }}
        />
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // Directory
  // ---------------------------------------------------------------------------

  return (
    <section
      className={className}
      aria-labelledby="device-directory-title"
    >
      <div className="space-y-6">
        <DeviceDirectoryHeader
          totalDevices={devices.length}
          filteredDevices={filteredDevices.length}
          activeFilterCount={activeFilterCount}
        />

        <div className="space-y-4">
          <DeviceSearch
            value={filters.search}
            onChange={(value) =>
              handleFilterChange({ search: value })
            }
            disabled={query.isLoading}
          />

          <DeviceFilters
            filters={filters}
            onChange={handleFilterChange}
            disabled={query.isLoading}
          />

          {hasActiveFilters && (
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <DeviceFilterChips
                filters={filters}
                onChange={handleFilterChange}
                onClearAll={handleResetFilters}
              />

              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={handleResetFilters}
              >
                Reset filters
              </Button>
            </div>
          )}
        </div>

        {query.isLoading ? (
          <DeviceTableSkeleton />
        ) : (
          <>
            <DeviceTable
              devices={paginatedDevices}
              onTrust={handleTrust}
              onRevoke={handleRevoke}
              actionsDisabled={isOperationPending}
            />

            {filteredDevices.length > 0 && (
              <DevicePagination
                page={currentPage}
                pageSize={pageSize}
                totalItems={filteredDevices.length}
                onPageChange={setPage}
                onPageSizeChange={handlePageSizeChange}
              />
            )}

            {filteredDevices.length === 0 && devices.length > 0 && (
              <div className="rounded-[var(--radius-lg)] border border-dashed border-[var(--border)] px-5 py-4 text-center">
                <p className="text-sm font-medium text-[var(--foreground)]">
                  No matching devices
                </p>

                <p className="mt-1 text-sm text-[var(--foreground-muted)]">
                  No devices match the selected search and filters.
                </p>

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="mt-4"
                  onClick={handleResetFilters}
                >
                  Clear filters
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
