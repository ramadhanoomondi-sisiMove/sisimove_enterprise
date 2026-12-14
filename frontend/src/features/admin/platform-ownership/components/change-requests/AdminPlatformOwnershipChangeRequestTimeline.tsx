
'use client';

import { CircleDot } from 'lucide-react';

import { Card } from '@/components/ui';

import { AdminPlatformOwnershipEmptyState } from '../shared';

import { AdminPlatformOwnershipChangeRequestStatus, type AdminPlatformOwnershipChangeRequestModel } from '../../models';

import { AdminPlatformOwnershipChangeRequestStatusBadge } from './AdminPlatformOwnershipChangeRequestStatusBadge';

export interface AdminPlatformOwnershipChangeRequestTimelineProps {
  request: AdminPlatformOwnershipChangeRequestModel;
  className?: string;
}

function formatDate(value?: string): string {
  if (!value) return 'Not recorded';

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return 'Date unavailable';

  return new Intl.DateTimeFormat(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(date);
}

export function AdminPlatformOwnershipChangeRequestTimeline({
  request,
  className,
}: AdminPlatformOwnershipChangeRequestTimelineProps) {
  const entries = [
    {
      key: 'created',
      label: 'Request submitted',
      date: request.createdAt,
      description: request.reason,
      visible: true,
    },
    {
      key: 'reviewed',
      label: 'Request reviewed',
      date: request.reviewedAt,
      description: request.reviewedByIdentityPublicId
        ? `Reviewed by ${request.reviewedByIdentityPublicId}`
        : undefined,
      visible: Boolean(request.reviewedAt),
    },
    {
      key: 'rejected',
      label: 'Request rejected',
      date:
        request.status === AdminPlatformOwnershipChangeRequestStatus.REJECTED
          ? request.reviewedAt
          : undefined,
      description: request.rejectionReason,
      visible:
        request.status === AdminPlatformOwnershipChangeRequestStatus.REJECTED,
    },
    {
      key: 'completed',
      label: 'Ownership transfer completed',
      date: request.completedAt,
      description: 'The ownership transfer workflow was completed.',
      visible: Boolean(request.completedAt),
    },
    {
      key: 'expires',
      label: 'Request expiry',
      date: request.expiresAt,
      description: 'Configured request expiration date.',
      visible: Boolean(request.expiresAt),
    },
  ].filter((entry) => entry.visible);

  return (
    <Card
      padding="lg"
      className={['min-w-0', className].filter(Boolean).join(' ')}
    >
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-[var(--foreground)]">
          Request timeline
        </h3>
        <p className="mt-1 text-xs text-[var(--foreground-muted)]">
          Recorded lifecycle information for this request
        </p>
      </div>

      {entries.length === 0 ? (
        <AdminPlatformOwnershipEmptyState
          title="No timeline activity"
          description="There are no recorded lifecycle events for this request."
        />
      ) : (
        <ol className="space-y-0">
          {entries.map((entry, index) => (
            <li key={entry.key} className="flex gap-3">
              <div className="flex w-5 shrink-0 flex-col items-center">
                <span className="relative z-10 mt-1 flex h-5 w-5 items-center justify-center rounded-full bg-[var(--brand-soft)] text-[var(--brand)]">
                  <CircleDot aria-hidden="true" className="h-3.5 w-3.5" />
                </span>

                {index !== entries.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="mt-1 min-h-8 w-px flex-1 bg-[var(--border)]"
                  />
                )}
              </div>

              <div className="min-w-0 flex-1 pb-6">
                <p className="text-sm font-medium text-[var(--foreground)]">
                  {entry.label}
                </p>
                <p className="mt-1 text-xs text-[var(--foreground-muted)]">
                  {formatDate(entry.date)}
                </p>

                {entry.description && (
                  <p className="mt-2 whitespace-pre-wrap text-sm text-[var(--foreground-secondary)]">
                    {entry.description}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>
      )}

      <div className="mt-2 border-t border-[var(--border-subtle)] pt-4">
        <AdminPlatformOwnershipChangeRequestStatusBadge
          status={request.status}
          size="md"
        />
      </div>
    </Card>
  );
}
