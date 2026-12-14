
'use client';

import {
  CalendarClock,
  Fingerprint,
  GitBranch,
  UserRound,
} from 'lucide-react';

import type { ReactNode } from 'react';

import { Card } from '@/components/ui';

import { AdminPlatformOwnershipMetadataViewer } from '../shared';

import {
  type AdminPlatformOwnershipAuditEventModel,
} from '../../models';

import { AdminPlatformOwnershipAuditEventTypeBadge } from './AdminPlatformOwnershipAuditEventTypeBadge';

export interface AdminPlatformOwnershipAuditEventDetailsProps {
  event: AdminPlatformOwnershipAuditEventModel;
  className?: string;
}

function formatDate(value: string): string {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return 'Date unavailable';
  }

  return new Intl.DateTimeFormat(undefined, {
    dateStyle: 'full',
    timeStyle: 'medium',
  }).format(date);
}

function DetailItem({
  label,
  value,
  icon,
  breakAll = false,
}: {
  label: string;
  value?: string;
  icon?: ReactNode;
  breakAll?: boolean;
}) {
  if (!value) {
    return null;
  }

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
        ]
          .filter(Boolean)
          .join(' ')}
      >
        {value}
      </p>
    </div>
  );
}

export function AdminPlatformOwnershipAuditEventDetails({
  event,
  className,
}: AdminPlatformOwnershipAuditEventDetailsProps) {
  return (
    <div className={['space-y-4', className].filter(Boolean).join(' ')}>
      <Card padding="lg">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
              Audit event
            </p>

            <h2 className="mt-1 break-all font-mono text-sm font-semibold text-[var(--foreground)]">
              {event.publicId}
            </h2>
          </div>

          <AdminPlatformOwnershipAuditEventTypeBadge
            type={event.type}
            size="md"
          />
        </div>

        <div className="mt-5 grid gap-5 border-t border-[var(--border-subtle)] pt-5 sm:grid-cols-2">
          <DetailItem
            label="Recorded at"
            value={formatDate(event.createdAt)}
            icon={<CalendarClock className="h-4 w-4" />}
          />

          <DetailItem
            label="Actor identity"
            value={event.actorIdentityPublicId}
            icon={<UserRound className="h-4 w-4" />}
            breakAll
          />

          <DetailItem
            label="Previous owner identity"
            value={event.previousOwnerIdentityPublicId}
            icon={<GitBranch className="h-4 w-4" />}
            breakAll
          />

          <DetailItem
            label="New owner identity"
            value={event.newOwnerIdentityPublicId}
            icon={<GitBranch className="h-4 w-4" />}
            breakAll
          />

          <DetailItem
            label="Related change request"
            value={event.changeRequestPublicId}
            icon={<Fingerprint className="h-4 w-4" />}
            breakAll
          />
        </div>

        {event.reason && (
          <div className="mt-5 border-t border-[var(--border-subtle)] pt-5">
            <p className="text-xs font-medium text-[var(--foreground-muted)]">
              Reason
            </p>

            <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-[var(--foreground)]">
              {event.reason}
            </p>
          </div>
        )}
      </Card>

      {event.metadata && (
        <AdminPlatformOwnershipMetadataViewer
          metadata={event.metadata}
        />
      )}
    </div>
  );
}
