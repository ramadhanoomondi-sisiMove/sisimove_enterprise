'use client';

import { Card } from '@/components/ui';

import {
  formatNumber,
} from '@/foundation';

import type {
  AdminMessagingMessageSummary,
} from '@/features/admin/communications/messaging/models';

import {
  MessagingMessageTypeBadge,
  MessagingStatusBadge,
} from '../shared';

// =============================================================================
// Props
// =============================================================================

export interface MessagingMessageSummaryProps {
  readonly messages: AdminMessagingMessageSummary;
}

// =============================================================================
// Component
// =============================================================================

export function MessagingMessageSummary({
  messages,
}: MessagingMessageSummaryProps) {
  return (
    <Card
      header={
        <div>
          <h3 className="text-sm font-semibold text-[var(--foreground)]">
            Message Summary
          </h3>

          <p className="text-xs text-[var(--foreground-muted)]">
            Message distribution by type and lifecycle status.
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
            messages.byType,
          ).map(([type, count]) => (
            <div
              key={type}
              className="flex items-center justify-between gap-3"
            >
              <MessagingMessageTypeBadge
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
            messages.byStatus,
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
        {/* Lifecycle Metrics                                                  */}
        {/* ------------------------------------------------------------------ */}

        <div className="border-t border-[var(--border)] pt-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm text-[var(--foreground-secondary)]">
                Sent
              </span>

              <span className="font-medium text-[var(--foreground)]">
                {formatNumber(messages.sent)}
              </span>
            </div>

            <div className="flex items-center justify-between gap-3">
              <span className="text-sm text-[var(--foreground-secondary)]">
                Edited
              </span>

              <span className="font-medium text-[var(--foreground)]">
                {formatNumber(messages.edited)}
              </span>
            </div>

            <div className="flex items-center justify-between gap-3">
              <span className="text-sm text-[var(--foreground-secondary)]">
                Deleted
              </span>

              <span className="font-medium text-[var(--foreground)]">
                {formatNumber(messages.deleted)}
              </span>
            </div>

            <div className="flex items-center justify-between gap-3">
              <span className="text-sm text-[var(--foreground-secondary)]">
                Moderated
              </span>

              <span className="font-medium text-[var(--foreground)]">
                {formatNumber(messages.moderated)}
              </span>
            </div>
          </div>
        </div>

        {/* ------------------------------------------------------------------ */}
        {/* Totals                                                             */}
        {/* ------------------------------------------------------------------ */}

        <div className="border-t border-[var(--border)] pt-4">
          <div className="flex items-center justify-between gap-3">
            <span className="text-sm font-medium text-[var(--foreground-secondary)]">
              Total Messages
            </span>

            <span className="text-base font-semibold text-[var(--foreground)]">
              {formatNumber(messages.total)}
            </span>
          </div>
        </div>
      </div>
    </Card>
  );
}

export default MessagingMessageSummary;