'use client';

import { cn } from '@/foundation/utils/cn';

import {
  formatNumber,
} from '@/foundation';

import {
  useAdminMessagingOverview,
} from '@/features/admin/communications/messaging/hooks';

import {
  MessagingErrorState,
  MessagingLoadingState,
} from '../shared';

import {
  MessagingSectionHeader,
} from '../layout';

import {
  MessagingConversationActivity,
} from './MessagingConversationActivity';

import {
  MessagingConversationSummary,
} from './MessagingConversationSummary';

import {
  MessagingControlAlerts,
} from './MessagingControlAlerts';

import {
  MessagingMessageSummary,
} from './MessagingMessageSummary';

import {
  MessagingMetricGrid,
  type MessagingMetric,
} from './MessagingMetricGrid';

// =============================================================================
// Types
// =============================================================================

export interface MessagingOverviewProps {
  readonly className?: string;
}

// =============================================================================
// Metrics
// =============================================================================

function getMessagingMetrics(
  totalConversations: number,
  activeConversations: number,
  totalMessages: number,
  moderatedMessages: number,
): MessagingMetric[] {
  return [
    {
      id: 'total-conversations',
      label: 'Conversations',
      value: formatNumber(totalConversations),
      description:
        'Total conversation records.',
    },

    {
      id: 'active-conversations',
      label: 'Active Conversations',
      value: formatNumber(activeConversations),
      description:
        'Currently active conversations.',
    },

    {
      id: 'total-messages',
      label: 'Messages',
      value: formatNumber(totalMessages),
      description:
        'Total messages in the system.',
    },

    {
      id: 'moderated-messages',
      label: 'Moderated Messages',
      value: formatNumber(moderatedMessages),
      description:
        'Messages marked as moderated.',
    },
  ];
}

// =============================================================================
// Component
// =============================================================================

export function MessagingOverview({
  className,
}: MessagingOverviewProps) {
  const {
    overview,
    data,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useAdminMessagingOverview();

  // ---------------------------------------------------------------------------
  // Initial Loading
  // ---------------------------------------------------------------------------

  if (isLoading && data === undefined) {
    return (
      <MessagingLoadingState />
    );
  }

  // ---------------------------------------------------------------------------
  // Initial Error
  // ---------------------------------------------------------------------------

  if (isError && data === undefined) {
    return (
      <MessagingErrorState
        title="Unable to load messaging overview"
        description="We could not retrieve messaging records. Please try again."
        retryAction={{
          label: 'Try again',
          onClick: () => {
            void refetch();
          },
        }}
      />
    );
  }

  // ---------------------------------------------------------------------------
  // Derived Data
  // ---------------------------------------------------------------------------

  const metrics = getMessagingMetrics(
    overview.conversations.total,
    overview.conversations.active,
    overview.messages.total,
    overview.messages.moderated,
  );

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <section
      aria-label="Messaging overview"
      aria-busy={isFetching}
      className={cn(
        'flex',
        'min-w-0',
        'flex-col',
        'gap-6',
        className,
      )}
    >
      <MessagingSectionHeader
        title="Messaging Overview"
        description="A summary of messaging conversations, message activity, communication volume and operational health."
        actions={
          isFetching ? (
            <span className="text-xs text-[var(--foreground-muted)]">
              Updating...
            </span>
          ) : undefined
        }
      />

      <MessagingMetricGrid
        metrics={metrics}
        columns={4}
      />

      <div
        className="
          grid
          min-w-0
          grid-cols-1
          gap-4
          xl:grid-cols-2
        "
      >
        <MessagingConversationSummary
          conversations={
            overview.conversations
          }
        />

        <MessagingMessageSummary
          messages={
            overview.messages
          }
        />
      </div>

      <div
        className="
          grid
          min-w-0
          grid-cols-1
          gap-4
          xl:grid-cols-2
        "
      >
        <MessagingConversationActivity />

        <MessagingControlAlerts />
      </div>
    </section>
  );
}

export default MessagingOverview;