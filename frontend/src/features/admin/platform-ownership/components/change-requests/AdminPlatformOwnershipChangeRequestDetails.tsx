
'use client';

import {
  CalendarClock,
  Fingerprint,
  UserRound,
} from 'lucide-react';

import { Card } from '@/components/ui';

import { AdminPlatformOwnershipMetadataViewer } from '../shared';

import type { AdminPlatformOwnershipChangeRequestModel } from '../../models';

import { AdminPlatformOwnershipChangeRequestStatusBadge } from './AdminPlatformOwnershipChangeRequestStatusBadge';

export interface AdminPlatformOwnershipChangeRequestDetailsProps {
  request: AdminPlatformOwnershipChangeRequestModel;
  className?: string;
}

function formatDate(value?: string): string {
  if (!value) return 'Not recorded';

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return 'Date unavailable';
  }

  return new Intl.DateTimeFormat(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(date);
}

function Detail({
  label,
  value,
  icon,
  breakAll = false,
}: {
  label: string;
  value?: string;
  icon?: React.ReactNode;
  breakAll?: boolean;
}) {
  return (
    <div className="min-w-0">
      <p className="flex items-center gap-2 text-xs font-medium text-[var(--foreground-muted)]">
        {icon}
        {label}
      </p>
      <p
        className={[
          'mt-1 text-sm text-[var(--foreground)]',
          breakAll ? 'break-all font-mono' : '',
        ].join(' ')}
      >
        {value || 'Not recorded'}
      </p>
    </div>
  );
}

export function AdminPlatformOwnershipChangeRequestDetails({
  request,
  className,
}: AdminPlatformOwnershipChangeRequestDetailsProps) {
  return (
    <div className={['space-y-4', className].filter(Boolean).join(' ')}>
      <Card padding="lg">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
              Change request
            </p>
            <p className="mt-1 break-all font-mono text-sm font-semibold text-[var(--foreground)]">
              {request.publicId}
            </p>
          </div>

          <AdminPlatformOwnershipChangeRequestStatusBadge
            status={request.status}
            size="md"
          />
        </div>

        <div className="mt-5 grid gap-5 border-t border-[var(--border-subtle)] pt-5 sm:grid-cols-2">
          <Detail
            label="Current owner at submission"
            value={request.currentOwnerIdentityPublicId}
            icon={<Fingerprint className="h-4 w-4" />}
            breakAll
          />
          <Detail
            label="Proposed owner"
            value={request.proposedOwnerIdentityPublicId}
            icon={<Fingerprint className="h-4 w-4" />}
            breakAll
          />
          <Detail
            label="Requested by"
            value={request.requestedByIdentityPublicId}
            icon={<UserRound className="h-4 w-4" />}
            breakAll
          />
          <Detail
            label="Submitted"
            value={formatDate(request.createdAt)}
            icon={<CalendarClock className="h-4 w-4" />}
          />
          <Detail
            label="Reviewed by"
            value={request.reviewedByIdentityPublicId}
            breakAll
          />
          <Detail
            label="Reviewed at"
            value={formatDate(request.reviewedAt)}
          />
          <Detail
            label="Expires at"
            value={formatDate(request.expiresAt)}
          />
          <Detail
            label="Completed at"
            value={formatDate(request.completedAt)}
          />
        </div>

        <div className="mt-5 border-t border-[var(--border-subtle)] pt-5">
          <p className="text-xs font-medium text-[var(--foreground-muted)]">
            Request reason
          </p>
          <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-[var(--foreground)]">
            {request.reason}
          </p>
        </div>

        {request.rejectionReason && (
          <div className="mt-5 rounded-[var(--radius-md)] border border-[var(--danger)]/20 bg-[var(--danger-soft)] p-4">
            <p className="text-xs font-semibold text-[var(--danger)]">
              Rejection reason
            </p>
            <p className="mt-1 whitespace-pre-wrap text-sm text-[var(--foreground)]">
              {request.rejectionReason}
            </p>
          </div>
        )}
      </Card>

      {request.metadata && (
        <AdminPlatformOwnershipMetadataViewer
          metadata={request.metadata}
        />
      )}
    </div>
  );
}
