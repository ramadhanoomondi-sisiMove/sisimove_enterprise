
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Admin Messaging Conversation Directory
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
  useAdminMessagingConversations,
  useAdminMessagingConversationFilters,
} from '@/features/admin/communications/messaging/hooks';

import type {
  AdminMessagingConversation,
  AdminMessagingConversationFilters,
} from '@/features/admin/communications/messaging/models';

import {
  MessagingConversationDirectoryHeader,
} from './MessagingConversationDirectoryHeader';

import {
  MessagingConversationSearch,
} from './MessagingConversationSearch';

import {
  MessagingConversationFilters,
} from './MessagingConversationFilters';

import {
  MessagingConversationFilterChips,
} from './MessagingConversationFilterChips';

import {
  MessagingConversationTable,
} from './MessagingConversationTable';

import {
  MessagingConversationTableSkeleton,
} from './MessagingConversationTableSkeleton';

// =============================================================================
// Types
// =============================================================================

export interface MessagingConversationDirectoryProps {
  readonly className?: string;
  readonly onClose?: (
    conversation: AdminMessagingConversation,
  ) => void;
}

// =============================================================================
// Messaging Conversation Directory
// =============================================================================

export function MessagingConversationDirectory({
  className,
  onClose,
}: MessagingConversationDirectoryProps) {
  // ---------------------------------------------------------------------------
  // Filter State
  // ---------------------------------------------------------------------------

  const {
    filters,
    setFilters,
    resetFilters,
    hasActiveFilters,
  } = useAdminMessagingConversationFilters();

  // ---------------------------------------------------------------------------
  // Search State
  // ---------------------------------------------------------------------------

  const [search, setSearch] = useState('');

  // ---------------------------------------------------------------------------
  // Directory Query
  // ---------------------------------------------------------------------------

  const {
    conversations,
    data,
    query,
    isLoading,
    isFetching,
    refetch,
  } = useAdminMessagingConversations(filters);

  // ---------------------------------------------------------------------------
  // Local Search
  // ---------------------------------------------------------------------------

  const filteredConversations = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    if (!normalizedSearch) {
      return conversations;
    }

    return conversations.filter((conversation) => {
      const searchableValues = [
        conversation.publicId,
        conversation.journeyPublicId,
        conversation.bookingPublicId,
        conversation.type,
        conversation.status,
      ];

      return searchableValues.some((value) =>
        value?.toLowerCase().includes(normalizedSearch),
      );
    });
  }, [conversations, search]);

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
    nextFilters: AdminMessagingConversationFilters,
  ): void {
    setFilters(nextFilters);
  }

  function handleRemoveFilter(
    key: keyof AdminMessagingConversationFilters,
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
          title="Unable to load conversations"
          description={
            query.error instanceof Error
              ? query.error.message
              : 'An unexpected error occurred while loading the messaging conversation directory.'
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
      aria-label="Messaging conversation directory"
      aria-busy={isFetching}
    >
      <div className="space-y-6">

        {/* Directory Header */}

        <MessagingConversationDirectoryHeader
          totalItems={data?.length ?? 0}
          onRefresh={() => {
            void refetch();
          }}
          isRefreshing={isFetching && !isLoading}
        />

        {/* Search and Filters */}

        <div className="space-y-4">
          <MessagingConversationSearch
            value={search}
            onChange={handleSearchChange}
            disabled={isLoading}
          />

          <MessagingConversationFilters
            value={filters}
            onChange={handleFilterChange}
            disabled={isLoading}
          />

          {hasActiveDirectoryFilters && (
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <MessagingConversationFilterChips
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

        {/* Loading and Directory Records */}

        {isLoading ? (
          <MessagingConversationTableSkeleton />
        ) : filteredConversations.length === 0 ? (
          <div
            className="rounded-[var(--radius-lg)] border border-dashed border-[var(--border)] px-5 py-8 text-center"
            role="status"
          >
            <p className="text-sm font-medium text-[var(--foreground)]">
              {hasActiveDirectoryFilters
                ? 'No matching conversations'
                : 'No conversations available'}
            </p>

            <p className="mt-1 text-sm text-[var(--foreground-muted)]">
              {hasActiveDirectoryFilters
                ? 'No conversations match the current search or selected filters.'
                : 'There are currently no messaging conversations to display.'}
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
          <div className="space-y-4">
            <MessagingConversationTable
              conversations={filteredConversations}
              onClose={onClose}
            />
          </div>
        )}

        {/* Background Refresh Indicator */}

        {isFetching && !isLoading && (
          <p
            className="text-xs text-[var(--foreground-muted)]"
            role="status"
          >
            Refreshing conversation information…
          </p>
        )}
      </div>
    </section>
  );
}
