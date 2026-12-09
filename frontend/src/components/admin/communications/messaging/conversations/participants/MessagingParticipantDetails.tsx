
import type { AdminMessagingParticipant } from '@/features/admin/communications/messaging/models';

import { MessagingPublicId } from '@/components/admin/communications/messaging/shared';
import {
  MessagingParticipantReadState,
  MessagingParticipantRoleBadge,
  MessagingParticipantStatusBadge,
} from '@/components/admin/communications/messaging/conversations/participants';

import { cn } from '@/foundation/utils/cn';

export interface MessagingParticipantDetailsProps {
  readonly participant: AdminMessagingParticipant;
  readonly className?: string;
}

function formatDateTime(value?: Date): string {
  if (!value) {
    return 'Not available';
  }

  return new Intl.DateTimeFormat('en-KE', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(value);
}

export function MessagingParticipantDetails({
  participant,
  className,
}: MessagingParticipantDetailsProps) {
  const timestamps = [
    { label: 'Joined at', value: participant.joinedAt },
    { label: 'Last updated', value: participant.updatedAt },
    { label: 'Left at', value: participant.leftAt },
    { label: 'Removed at', value: participant.removedAt },
  ];

  const capabilities = [
    { label: 'Can read messages', enabled: participant.canReadMessages },
    { label: 'Can send messages', enabled: participant.canSendMessages },
    { label: 'Can be modified', enabled: participant.canBeModified },
    { label: 'Can leave', enabled: participant.canLeave },
    { label: 'Can be removed', enabled: participant.canBeRemoved },
  ];

  return (
    <section
      aria-labelledby="participant-details-heading"
      className={cn(
        'rounded-xl border border-[var(--border)]',
        'bg-[var(--surface)] p-5',
        className,
      )}
    >
      <div className="mb-5 space-y-1">
        <h2
          id="participant-details-heading"
          className="text-base font-semibold text-[var(--foreground)]"
        >
          Participant details
        </h2>

        <p className="text-sm text-[var(--foreground-muted)]">
          Identity, participation status and permissions.
        </p>
      </div>

      <div className="mb-5 flex flex-wrap items-center gap-2">
        <MessagingParticipantRoleBadge role={participant.role} />
        <MessagingParticipantStatusBadge status={participant.status} />
      </div>

      <dl className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="min-w-0 space-y-1">
          <dt className="text-xs font-medium text-[var(--foreground-muted)]">
            Participant public ID
          </dt>
          <dd>
            <MessagingPublicId publicId={participant.publicId} />
          </dd>
        </div>

        <div className="min-w-0 space-y-1">
          <dt className="text-xs font-medium text-[var(--foreground-muted)]">
            Member public ID
          </dt>
          <dd>
            <MessagingPublicId publicId={participant.memberPublicId} />
          </dd>
        </div>

        <div className="space-y-1">
          <dt className="text-xs font-medium text-[var(--foreground-muted)]">
            Active
          </dt>
          <dd className="text-sm text-[var(--foreground)]">
            {participant.isActive ? 'Yes' : 'No'}
          </dd>
        </div>

        <div className="space-y-1">
          <dt className="text-xs font-medium text-[var(--foreground-muted)]">
            Usable
          </dt>
          <dd className="text-sm text-[var(--foreground)]">
            {participant.isUsable ? 'Yes' : 'No'}
          </dd>
        </div>
      </dl>

      <div className="mt-6 border-t border-[var(--border)] pt-5">
        <h3 className="mb-3 text-sm font-semibold text-[var(--foreground)]">
          Participation timeline
        </h3>

        <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {timestamps.map(({ label, value }) => (
            <div key={label} className="space-y-1">
              <dt className="text-xs text-[var(--foreground-muted)]">
                {label}
              </dt>
              <dd className="text-sm text-[var(--foreground)]">
                {value ? formatDateTime(value) : '—'}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-6 border-t border-[var(--border)] pt-5">
        <h3 className="mb-3 text-sm font-semibold text-[var(--foreground)]">
          Participant capabilities
        </h3>

        <ul className="space-y-3">
          {capabilities.map(({ label, enabled }) => (
            <li
              key={label}
              className="flex items-center justify-between gap-4"
            >
              <span className="text-sm text-[var(--foreground-secondary)]">
                {label}
              </span>

              <span
                className={cn(
                  'rounded-full px-2.5 py-1 text-xs font-medium',
                  enabled
                    ? 'bg-[var(--surface-success)] text-[var(--success)]'
                    : 'bg-[var(--surface-muted)] text-[var(--foreground-muted)]',
                )}
              >
                {enabled ? 'Available' : 'Unavailable'}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 border-t border-[var(--border)] pt-5">
        <MessagingParticipantReadState participant={participant} />
      </div>
    </section>
  );
}
