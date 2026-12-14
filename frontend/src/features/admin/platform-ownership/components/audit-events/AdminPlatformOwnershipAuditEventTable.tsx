
'use client';

import { Eye, ShieldCheck } from 'lucide-react';

import { Button, Card } from '@/components/ui';

import { AdminPlatformOwnershipEmptyState } from '../shared';

import type { AdminPlatformOwnershipAuditEventModel } from '../../models';

import { AdminPlatformOwnershipAuditEventTypeBadge } from './AdminPlatformOwnershipAuditEventTypeBadge';

export interface AdminPlatformOwnershipAuditEventTableProps {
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

export function AdminPlatformOwnershipAuditEventTable({
  events,
  onSelectEvent,
  className,
}: AdminPlatformOwnershipAuditEventTableProps) {
  return (
    <Card
      padding="none"
      className={['min-w-0', className].filter(Boolean).join(' ')}
    >
      <div className="flex items-center justify-between gap-3 border-b border-[var(--border-subtle)] px-4 py-4 sm:px-5">
        <div>
          <h3 className="text-sm font-semibold text-[var(--foreground)]">
            Ownership audit history
          </h3>

          <p className="mt-1 text-xs text-[var(--foreground-muted)]">
            Immutable record of platform ownership activity
          </p>
        </div>

        <ShieldCheck
          aria-hidden="true"
          className="h-5 w-5 shrink-0 text-[var(--success)]"
        />
      </div>

      {events.length === 0 ? (
        <AdminPlatformOwnershipEmptyState
          title="No audit events found"
          description="There are no ownership audit events matching the current filters."
          className="py-10"
        />
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[var(--border-subtle)] bg-[var(--background-subtle)]">
                <th className="px-5 py-3 text-xs font-semibold text-[var(--foreground-secondary)]">
                  Event
                </th>

                <th className="px-5 py-3 text-xs font-semibold text-[var(--foreground-secondary)]">
                  Actor identity
                </th>

                <th className="px-5 py-3 text-xs font-semibold text-[var(--foreground-secondary)]">
                  Reason
                </th>

                <th className="px-5 py-3 text-xs font-semibold text-[var(--foreground-secondary)]">
                  Recorded
                </th>

                {onSelectEvent && (
                  <th className="px-5 py-3 text-right text-xs font-semibold text-[var(--foreground-secondary)]">
                    Action
                  </th>
                )}
              </tr>
            </thead>

            <tbody className="divide-y divide-[var(--border-subtle)]">
              {events.map((event) => (
                <tr
                  key={event.publicId}
                  className="transition-colors hover:bg-[var(--background-subtle)]"
                >
                  <td className="px-5 py-4">
                    <div className="flex min-w-0 flex-col items-start gap-2">
                      <AdminPlatformOwnershipAuditEventTypeBadge
                        type={event.type}
                      />

                      <span className="max-w-56 truncate font-mono text-xs text-[var(--foreground-muted)]">
                        {event.publicId}
                      </span>
                    </div>
                  </td>

                  <td className="max-w-48 break-all px-5 py-4 text-xs text-[var(--foreground-secondary)]">
                    {event.actorIdentityPublicId ?? 'System / unavailable'}
                  </td>

                  <td className="max-w-64 px-5 py-4">
                    <p className="line-clamp-2 text-sm text-[var(--foreground-secondary)]">
                      {event.reason || 'No reason provided'}
                    </p>
                  </td>

                  <td className="whitespace-nowrap px-5 py-4 text-xs text-[var(--foreground-secondary)]">
                    {formatDate(event.createdAt)}
                  </td>

                  {onSelectEvent && (
                    <td className="px-5 py-4 text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onSelectEvent(event)}
                        leadingIcon={<Eye className="h-4 w-4" />}
                      >
                        Details
                      </Button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  );
}
