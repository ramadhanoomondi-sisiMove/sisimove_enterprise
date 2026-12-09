
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Admin Messaging Message Directory
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Coordinate Messaging Message directory components.
// - Load messages through useAdminMessagingMessages.
// - Manage filters through useAdminMessagingMessageFilters.
// - Manage local message search.
// - Display loading, error, empty, and populated states.
// - Refresh the directory through TanStack Query.
// - Forward message operation callbacks to the message table.
//
// IMPORTANT:
// - Filtering uses the existing backend query contract.
// - Search is performed locally.
// - No unsupported pagination is introduced.
// - The backend response remains authoritative.
// - Mutation logic remains outside the directory.
//
// -----------------------------------------------------------------------------

import {
  useMemo,
  useState,
} from 'react';

import {
  Button,
  ErrorState,
} from '@/components/ui';

import {
  useAdminMessagingMessages,
  useAdminMessagingMessageFilters,
} from '@/features/admin/communications/messaging/hooks';

import type {
  AdminMessagingMessage,
  AdminMessagingMessageFilters,
} from '@/features/admin/communications/messaging/models';

import {
  MessagingMessageDirectoryHeader,
} from './MessagingMessageDirectoryHeader';

import {
  MessagingMessageSearch,
} from './MessagingMessageSearch';

import {
  MessagingMessageFilters as MessagingMessageFiltersComponent,
} from './MessagingMessageFilters';

import {
  MessagingMessageFilterChips,
} from './MessagingMessageFilterChips';

import {
  MessagingMessageTable,
} from './MessagingMessageTable';

import {
  MessagingMessageTableSkeleton,
} from './MessagingMessageTableSkeleton';

// =============================================================================
// Types
// =============================================================================

export interface MessagingMessageDirectoryProps {
  readonly className?: string;
  readonly onEdit?: (message: AdminMessagingMessage) => void;
  readonly onDelete?: (message: AdminMessagingMessage) => void;
  readonly onModerate?: (message: AdminMessagingMessage) => void;
}

// =============================================================================
// Messaging Message Directory
// =============================================================================

export function MessagingMessageDirectory({
  className,
  onEdit,
  onDelete,
  onModerate,
}: MessagingMessageDirectoryProps) {
  // ---------------------------------------------------------------------------
  // Filter State
  // ---------------------------------------------------------------------------

  const {
    filters,
    setFilters,
    resetFilters,
    hasActiveFilters,
  } = useAdminMessagingMessageFilters();

  // ---------------------------------------------------------------------------
  // Search State
  // ---------------------------------------------------------------------------

  const [search, setSearch] = useState('');

  // ---------------------------------------------------------------------------
  // Directory Query
  // ---------------------------------------------------------------------------

  const {
    messages,
    data,
    query,
    isLoading,
    isFetching,
    refetch,
  } = useAdminMessagingMessages(filters);

  // ---------------------------------------------------------------------------
  // Local Search
  // ---------------------------------------------------------------------------

  const filteredMessages = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    if (!normalizedSearch) {
      return messages;
    }

    return messages.filter((message: AdminMessagingMessage) => {
      const searchableValues = [
        message.publicId,
        message.conversationPublicId,
        message.senderPublicId,
        message.assetPublicId,
        message.content,
        message.type,
        message.status,
      ];

      return searchableValues.some((value) =>
        value?.toLowerCase().includes(normalizedSearch),
      );
    });
  }, [messages, search]);

  // ---------------------------------------------------------------------------
  // Directory State
  // ---------------------------------------------------------------------------

  const hasActiveDirectoryFilters =
    hasActiveFilters || search.trim().length > 0;

  // ---------------------------------------------------------------------------
  // Search Updates
  // ---------------------------------------------------------------------------

  function handleSearchChange(value: string): void {
    setSearch(value);
  }

  // ---------------------------------------------------------------------------
  // Filter Updates
  // ---------------------------------------------------------------------------

  function handleFilterChange(
    nextFilters: AdminMessagingMessageFilters,
  ): void {
    setFilters(nextFilters);
  }

  function handleRemoveFilter(
    key: keyof AdminMessagingMessageFilters,
  ): void {
    const nextFilters = {
      ...filters,
    };

    delete nextFilters[key];

    setFilters(nextFilters);
  }

  // ---------------------------------------------------------------------------
  // Reset Filters
  // ---------------------------------------------------------------------------

  function handleResetFilters(): void {
    resetFilters();
    setSearch('');
  }

  // ---------------------------------------------------------------------------
  // Error State
  // ---------------------------------------------------------------------------

  if (query.error) {
    return (
      <div className={className}>
        <ErrorState
          title="Unable to load messages"
          description={
            query.error instanceof Error
              ? query.error.message
              : 'An unexpected error occurred while loading the messaging message directory.'
          }
          retryAction={{
            label: 'Retry',
            onClick: () => {
              void refetch();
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
      aria-label="Messaging message directory"
      aria-busy={isFetching}
    >
      <div className="space-y-6">

        {/* ----------------------------------------------------------------- */}
        {/* Directory Header                                                 */}
        {/* ----------------------------------------------------------------- */}

        <MessagingMessageDirectoryHeader
          totalItems={data?.length ?? 0}
          onRefresh={() => {
            void refetch();
          }}
          isRefreshing={isFetching && !isLoading}
        />

        {/* ----------------------------------------------------------------- */}
        {/* Search and Filters                                                */}
        {/* ----------------------------------------------------------------- */}

        <div className="space-y-4">

          <MessagingMessageSearch
            value={search}
            onChange={handleSearchChange}
            disabled={isLoading}
          />

          <MessagingMessageFiltersComponent
            value={filters}
            onChange={handleFilterChange}
            disabled={isLoading}
          />

          {hasActiveDirectoryFilters && (
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

              <MessagingMessageFilterChips
                filters={filters}
                onRemove={handleRemoveFilter}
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

        {/* ----------------------------------------------------------------- */}
        {/* Loading State                                                     */}
        {/* ----------------------------------------------------------------- */}

        {isLoading ? (
          <MessagingMessageTableSkeleton />
        ) : filteredMessages.length === 0 ? (

          /* --------------------------------------------------------------- */
          /* Empty State                                                     */
          /* --------------------------------------------------------------- */

          <div
            className="rounded-[var(--radius-lg)] border border-dashed border-[var(--border)] px-5 py-8 text-center"
            role="status"
          >
            <p className="text-sm font-medium text-[var(--foreground)]">
              {hasActiveDirectoryFilters
                ? 'No matching messages'
                : 'No messages available'}
            </p>

            <p className="mt-1 text-sm text-[var(--foreground-muted)]">
              {hasActiveDirectoryFilters
                ? 'No messages match the current search or selected filters.'
                : 'There are currently no messaging messages to display.'}
            </p>

            {hasActiveDirectoryFilters && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="mt-4"
                onClick={handleResetFilters}
              >
                Clear filters
              </Button>
            )}
          </div>

        ) : (

          /* --------------------------------------------------------------- */
          /* Message Records                                                 */
          /* --------------------------------------------------------------- */

          <div className="space-y-4">

            <MessagingMessageTable
              messages={filteredMessages}
              onEdit={onEdit}
              onDelete={onDelete}
              onModerate={onModerate}
            />

          </div>
        )}

        {/* ----------------------------------------------------------------- */}
        {/* Background Refresh Indicator                                     */}
        {/* ----------------------------------------------------------------- */}

        {isFetching && !isLoading && (
          <p
            className="text-xs text-[var(--foreground-muted)]"
            role="status"
          >
            Refreshing message information…
          </p>
        )}

      </div>
    </section>
  );
}

export default MessagingMessageDirectory;
