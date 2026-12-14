
'use client';

import { CircleDot, Eye } from 'lucide-react';

import { Button, Card } from '@/components/ui';

import { AdminPlatformOwnershipEmptyState } from '../shared';

import type { AdminPlatformOwnershipAuditEventModel } from '../../models';

import { AdminPlatformOwnershipAuditEventTypeBadge } from './AdminPlatformOwnershipAuditEventTypeBadge';

export interface AdminPlatformOwnershipAuditEventTimelineProps {
  events: AdminPlatformOwnershipAuditEventModel[];
  onSelectEvent?: (event: AdminPlatformOwnershipAuditEventModel) => void;
  className?: string;
}

function formatDate(value: string): string {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return 'Date unavailable';
  }

  return new Intl.DateTimeFormat(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(date);
}

export function AdminPlatformOwnershipAuditEventTimeline({
  events,
  onSelectEvent,
  className,
}: AdminPlatformOwnershipAuditEventTimelineProps) {
  const chronologicalEvents = [...events].sort(
    (a, b) =>
      new Date(b.createdAt).getTime() -
      new Date(a.createdAt).getTime(),
  );

  return (
    <Card
      padding="lg"
      className={['min-w-0', className].filter(Boolean).join(' ')}
    >
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-[var(--foreground)]">
          Ownership activity timeline
        </h3>

        <p className="mt-1 text-xs text-[var(--foreground-muted)]">
          Chronological history of ownership security events
        </p>
      </div>

      {chronologicalEvents.length === 0 ? (
        <AdminPlatformOwnershipEmptyState
          title="No activity to display"
          description="Ownership audit events will appear in this timeline when recorded."
          className="py-8"
        />
      ) : (
        <ol className="space-y-0">
          {chronologicalEvents.map((event, index) => {
            const isLast = index === chronologicalEvents.length - 1;

            return (
              <li key={event.publicId} className="relative flex gap-3">
                <div className="flex w-5 shrink-0 flex-col items-center">
                  <span className="relative z-10 mt-1 flex h-5 w-5 items-center justify-center rounded-full bg-[var(--brand-soft)] text-[var(--brand)]">
                    <CircleDot
                      aria-hidden="true"
                      className="h-3.5 w-3.5"
                    />
                  </span>

                  {!isLast && (
                    <span
                      aria-hidden="true"
                      className="mt-1 min-h-12 w-px flex-1 bg-[var(--border)]"
                    />
                  )}
                </div>

                <div className="min-w-0 flex-1 pb-6">
                  <div className="flex flex-wrap items-center gap-2">
                    <AdminPlatformOwnershipAuditEventTypeBadge
                      type={event.type}
                    />

                    <time
                      dateTime={event.createdAt}
                      className="text-xs text-[var(--foreground-muted)]"
                    >
                      {formatDate(event.createdAt)}
                    </time>
                  </div>

                  {event.reason && (
                    <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-[var(--foreground)]">
                      {event.reason}
                    </p>
                  )}

                  <div className="mt-2 space-y-1">
                    {event.actorIdentityPublicId && (
                      <p className="break-all text-xs text-[var(--foreground-muted)]">
                        Actor: {event.actorIdentityPublicId}
                      </p>
                    )}

                    {event.changeRequestPublicId && (
                      <p className="break-all text-xs text-[var(--foreground-muted)]">
                        Related request: {event.changeRequestPublicId}
                      </p>
                    )}
                  </div>

                  {onSelectEvent && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onSelectEvent(event)}
                      className="mt-2"
                      leadingIcon={<Eye className="h-4 w-4" />}
                    >
                      View event details
                    </Button>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </Card>
  );
}
