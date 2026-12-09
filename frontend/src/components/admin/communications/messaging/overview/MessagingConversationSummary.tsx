'use client';

import { Card } from '@/components/ui';

import {
  formatNumber,
} from '@/foundation';

import type {
  AdminMessagingConversationSummary,
} from '@/features/admin/communications/messaging/models';

import {
  MessagingConversationTypeBadge,
  MessagingStatusBadge,
} from '../shared';

// =============================================================================
// Props
// =============================================================================

export interface MessagingConversationSummaryProps {
  readonly conversations: AdminMessagingConversationSummary;
}

// =============================================================================
// Component
// =============================================================================

export function MessagingConversationSummary({
  conversations,
}: MessagingConversationSummaryProps) {
  return (
    <Card
      header={
        <div>
          <h3 className="text-sm font-semibold text-[var(--foreground)]">
            Conversation Summary
          </h3>

          <p className="text-xs text-[var(--foreground-muted)]">
            Conversation distribution by type and lifecycle status.
          </p>
        </div>
      }
    >
      <div className="space-y-6">
        {/* ------------------------------------------------------------------ */}
        {/* Types                                                              */}
        {/* ------------------------------------------------------------------ */}

        <div className="space-y-3">
          <h4 className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
            Types
          </h4>

          {Object.entries(
            conversations.byType,
          ).map(([type, count]) => (
            <div
              key={type}
              className="flex items-center justify-between gap-3"
            >
              <MessagingConversationTypeBadge
                type={type as never}
              />

              <span className="text-sm font-medium text-[var(--foreground)]">
                {formatNumber(count)}
              </span>
            </div>
          ))}
        </div>

        {/* ------------------------------------------------------------------ */}
        {/* Status                                                             */}
        {/* ------------------------------------------------------------------ */}

        <div className="space-y-3">
          <h4 className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
            Status
          </h4>

          {Object.entries(
            conversations.byStatus,
          ).map(([status, count]) => (
            <div
              key={status}
              className="flex items-center justify-between gap-3"
            >
              <MessagingStatusBadge
                status={status as never}
              />

              <span className="text-sm font-medium text-[var(--foreground)]">
                {formatNumber(count)}
              </span>
            </div>
          ))}
        </div>

        {/* ------------------------------------------------------------------ */}
        {/* Totals                                                             */}
        {/* ------------------------------------------------------------------ */}

        <div className="border-t border-[var(--border)] pt-4">
          <div className="flex items-center justify-between gap-3">
            <span className="text-sm font-medium text-[var(--foreground-secondary)]">
              Total Conversations
            </span>

            <span className="text-base font-semibold text-[var(--foreground)]">
              {formatNumber(conversations.total)}
            </span>
          </div>
        </div>
      </div>
    </Card>
  );
}

export default MessagingConversationSummary;