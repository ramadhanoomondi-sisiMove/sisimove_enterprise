
'use client';

import {
  CalendarClock,
  Fingerprint,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';

import { Badge, Card } from '@/components/ui';

import type {
  AdminPlatformOwnerModel,
  AdminPlatformOwnershipStatusModel,
} from '../../models';

export interface AdminPlatformOwnershipStatusCardProps {
  owner: AdminPlatformOwnerModel;
  status: AdminPlatformOwnershipStatusModel;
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

export function AdminPlatformOwnershipStatusCard({
  owner,
  status,
  className,
}: AdminPlatformOwnershipStatusCardProps) {
  const recoveryInProgress = status.recoveryInProgress;

  return (
    <Card
      padding="lg"
      className={['min-w-0', className].filter(Boolean).join(' ')}
    >
      <div className="flex flex-col gap-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-sm font-medium text-[var(--foreground-secondary)]">
              Current platform owner
            </p>

            <h2 className="mt-1 text-lg font-semibold text-[var(--foreground)]">
              Designated owner
            </h2>
          </div>

          <Badge
            variant={recoveryInProgress ? 'warning' : 'success'}
            leadingContent={
              recoveryInProgress ? (
                <ShieldAlert className="h-3.5 w-3.5" />
              ) : (
                <ShieldCheck className="h-3.5 w-3.5" />
              )
            }
          >
            {recoveryInProgress
              ? 'Recovery in progress'
              : 'Ownership protected'}
          </Badge>
        </div>

        <div className="rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--background-subtle)] p-4">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-[var(--brand-soft)] text-[var(--brand)]">
              <Fingerprint aria-hidden="true" className="h-5 w-5" />
            </span>

            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
                Owner identity public ID
              </p>

              <p className="mt-1 break-all font-mono text-sm text-[var(--foreground)]">
                {owner.ownerIdentityPublicId}
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <div className="flex items-center gap-2 text-xs text-[var(--foreground-muted)]">
              <CalendarClock aria-hidden="true" className="h-4 w-4" />
              Appointment date
            </div>

            <p className="mt-1 text-sm font-medium text-[var(--foreground)]">
              {formatDate(owner.appointedAt)}
            </p>
          </div>

          <div>
            <p className="text-xs text-[var(--foreground-muted)]">
              Ownership record version
            </p>

            <p className="mt-1 text-sm font-medium tabular-nums text-[var(--foreground)]">
              {owner.version}
            </p>
          </div>
        </div>

        {owner.appointedByIdentityPublicId && (
          <div className="border-t border-[var(--border-subtle)] pt-4">
            <p className="text-xs text-[var(--foreground-muted)]">
              Appointed by identity
            </p>

            <p className="mt-1 break-all font-mono text-sm text-[var(--foreground-secondary)]">
              {owner.appointedByIdentityPublicId}
            </p>
          </div>
        )}
      </div>
    </Card>
  );
}
