
'use client';

import {
  CalendarClock,
  Fingerprint,
  RefreshCw,
} from 'lucide-react';

import { Card } from '@/components/ui';

import type { AdminPlatformOwnerModel } from '../../models';

export interface AdminPlatformOwnerAppointmentDetailsProps {
  owner: AdminPlatformOwnerModel;
  className?: string;
}

function formatDate(value: string): string {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return 'Date unavailable';
  }

  return new Intl.DateTimeFormat(undefined, {
    dateStyle: 'full',
    timeStyle: 'short',
  }).format(date);
}

export function AdminPlatformOwnerAppointmentDetails({
  owner,
  className,
}: AdminPlatformOwnerAppointmentDetailsProps) {
  return (
    <Card
      padding="lg"
      className={['min-w-0', className].filter(Boolean).join(' ')}
    >
      <div>
        <h3 className="text-sm font-semibold text-[var(--foreground)]">
          Appointment details
        </h3>

        <p className="mt-1 text-xs text-[var(--foreground-muted)]">
          Information recorded for the designated platform owner
        </p>
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div className="min-w-0">
          <p className="flex items-center gap-2 text-xs font-medium text-[var(--foreground-muted)]">
            <CalendarClock aria-hidden="true" className="h-4 w-4" />
            Appointment date
          </p>

          <p className="mt-1 text-sm font-medium text-[var(--foreground)]">
            {formatDate(owner.appointedAt)}
          </p>
        </div>

        <div className="min-w-0">
          <p className="flex items-center gap-2 text-xs font-medium text-[var(--foreground-muted)]">
            <RefreshCw aria-hidden="true" className="h-4 w-4" />
            Record version
          </p>

          <p className="mt-1 text-sm font-medium tabular-nums text-[var(--foreground)]">
            {owner.version}
          </p>
        </div>

        <div className="min-w-0 sm:col-span-2">
          <p className="flex items-center gap-2 text-xs font-medium text-[var(--foreground-muted)]">
            <Fingerprint aria-hidden="true" className="h-4 w-4" />
            Appointed by identity
          </p>

          <p className="mt-1 break-all font-mono text-sm text-[var(--foreground-secondary)]">
            {owner.appointedByIdentityPublicId ?? 'Not recorded'}
          </p>
        </div>
      </div>
    </Card>
  );
}
