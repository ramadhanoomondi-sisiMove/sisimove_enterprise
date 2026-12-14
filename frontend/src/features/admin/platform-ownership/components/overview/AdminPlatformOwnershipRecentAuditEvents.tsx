
'use client';

import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Clock3,
  ShieldAlert,
  ShieldCheck,
  UserRound,
} from 'lucide-react';

import { Badge, Button, Card } from '@/components/ui';

import { AdminPlatformOwnershipEmptyState } from '../shared';

import {
  AdminPlatformOwnershipAuditEventType,
  type AdminPlatformOwnershipAuditEventModel,
} from '../../models';

export interface AdminPlatformOwnershipRecentAuditEventsProps {
  events: AdminPlatformOwnershipAuditEventModel[];
  onViewAll?: () => void;
  className?: string;
}

const eventPresentation: Record<
  AdminPlatformOwnershipAuditEventType,
  {
    label: string;
    description: string;
    icon: typeof Activity;
    variant: 'default' | 'brand' | 'success' | 'warning' | 'danger';
  }
> = {
  [AdminPlatformOwnershipAuditEventType.OWNER_INITIALIZED]: {
    label: 'Owner initialized',
    description: 'Initial platform owner was established.',
    icon: ShieldCheck,
    variant: 'success',
  },
  [AdminPlatformOwnershipAuditEventType.OWNER_IDENTITY_UPDATED]: {
    label: 'Owner identity updated',
    description: 'The owner identity record was updated.',
    icon: UserRound,
    variant: 'brand',
  },
  [AdminPlatformOwnershipAuditEventType.OWNERSHIP_CHANGE_REQUESTED]: {
    label: 'Change requested',
    description: 'An ownership change request was submitted.',
    icon: Clock3,
    variant: 'warning',
  },
  [AdminPlatformOwnershipAuditEventType.OWNERSHIP_CHANGE_APPROVED]: {
    label: 'Change approved',
    description: 'An ownership change request was approved.',
    icon: CheckCircle2,
    variant: 'success',
  },
  [AdminPlatformOwnershipAuditEventType.OWNERSHIP_CHANGE_REJECTED]: {
    label: 'Change rejected',
    description: 'An ownership change request was rejected.',
    icon: ShieldAlert,
    variant: 'danger',
  },
  [AdminPlatformOwnershipAuditEventType.OWNERSHIP_CHANGE_CANCELLED]: {
    label: 'Change cancelled',
    description: 'An ownership change request was cancelled.',
    icon: Activity,
    variant: 'default',
  },
  [AdminPlatformOwnershipAuditEventType.OWNERSHIP_TRANSFER_COMPLETED]: {
    label: 'Transfer completed',
    description: 'Platform ownership transfer was completed.',
    icon: CheckCircle2,
    variant: 'success',
  },
  [AdminPlatformOwnershipAuditEventType.OWNERSHIP_RECOVERY_INITIATED]: {
    label: 'Recovery initiated',
    description: 'A platform ownership recovery process was initiated.',
    icon: ShieldAlert,
    variant: 'warning',
  },
  [AdminPlatformOwnershipAuditEventType.OWNERSHIP_RECOVERY_COMPLETED]: {
    label: 'Recovery completed',
    description: 'A platform ownership recovery process was completed.',
    icon: ShieldCheck,
    variant: 'success',
  },
  [AdminPlatformOwnershipAuditEventType.OWNERSHIP_PROTECTION_VIOLATION]: {
    label: 'Protection violation',
    description: 'An ownership protection violation was recorded.',
    icon: ShieldAlert,
    variant: 'danger',
  },
};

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

export function AdminPlatformOwnershipRecentAuditEvents({
  events,
  onViewAll,
  className,
}: AdminPlatformOwnershipRecentAuditEventsProps) {
  return (
    <Card
      padding="none"
      className={['min-w-0', className].filter(Boolean).join(' ')}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] px-4 py-4 sm:px-5">
        <div>
          <h3 className="text-sm font-semibold text-[var(--foreground)]">
            Recent audit events
          </h3>
          <p className="mt-1 text-xs text-[var(--foreground-muted)]">
            Recorded platform ownership security activity
          </p>
        </div>

        {onViewAll && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onViewAll}
            trailingIcon={<ArrowRight className="h-4 w-4" />}
          >
            View all
          </Button>
        )}
      </div>

      {events.length === 0 ? (
        <AdminPlatformOwnershipEmptyState
          title="No audit events"
          description="Ownership security events will appear here as they are recorded."
          icon={<Activity className="h-6 w-6" />}
          className="py-10"
        />
      ) : (
        <ol className="divide-y divide-[var(--border-subtle)]">
          {events.map((event) => {
            const presentation = eventPresentation[event.type];
            const Icon = presentation.icon;

            return (
              <li
                key={event.publicId}
                className="flex gap-3 px-4 py-4 sm:px-5"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-[var(--background-muted)] text-[var(--foreground-secondary)]">
                  <Icon aria-hidden="true" className="h-4 w-4" />
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-medium text-[var(--foreground)]">
                      {presentation.label}
                    </p>

                    <Badge variant={presentation.variant} size="sm">
                      Recorded
                    </Badge>
                  </div>

                  <p className="mt-1 text-xs text-[var(--foreground-secondary)]">
                    {presentation.description}
                  </p>

                  {event.reason && (
                    <p className="mt-2 text-sm text-[var(--foreground)]">
                      {event.reason}
                    </p>
                  )}

                  <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[var(--foreground-muted)]">
                    <span>{formatDate(event.createdAt)}</span>

                    {event.actorIdentityPublicId && (
                      <span className="break-all">
                        Actor: {event.actorIdentityPublicId}
                      </span>
                    )}

                    {event.changeRequestPublicId && (
                      <span className="break-all">
                        Request: {event.changeRequestPublicId}
                      </span>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </Card>
  );
}
