import Link from 'next/link';

import { formatDateTime } from '@/foundation';
import { ADMIN_ROUTES } from '@/foundation/routing/admin-routes';

import type {
  AdminSession,
} from '@/features/admin/security/sessions/models/admin-session.model';

import {
  SessionStatusBadge,
  SessionPublicId,
  SessionIdentityLink,
  SessionDeviceReference,
  SessionLocation,
} from '../shared';

import { SessionActionsMenu } from '../operations';

export interface SessionTableRowProps {
  readonly session: AdminSession;
  readonly onRevoke: (session: AdminSession) => void;
  readonly onExpire: (session: AdminSession) => void;
  readonly actionsDisabled?: boolean;
}

export function SessionTableRow({
  session,
  onRevoke,
  onExpire,
  actionsDisabled = false,
}: SessionTableRowProps) {
  return (
    <tr className="border-b border-[var(--border-subtle)] last:border-0 hover:bg-[var(--background-subtle)]">
      <td className="px-4 py-3">
        <div className="space-y-1">
          <Link
            href={ADMIN_ROUTES.SESSION(session.publicId)}
            className="inline-flex rounded-sm focus-visible:outline-2 focus-visible:outline-[var(--brand)] focus-visible:outline-offset-2"
          >
            <SessionPublicId
              publicId={session.publicId}
              truncate
            />
          </Link>

          <div>
            <SessionStatusBadge status={session.status} />
          </div>
        </div>
      </td>

      <td className="px-4 py-3">
        <SessionIdentityLink
          identityPublicId={session.identityPublicId}
          href={ADMIN_ROUTES.MEMBER(session.identityPublicId)}
        />
      </td>

      <td className="px-4 py-3">
        <SessionDeviceReference
          devicePublicId={session.devicePublicId}
        />
      </td>

      <td className="px-4 py-3">
        <SessionLocation
          city={session.city}
          countryCode={session.countryCode}
        />

        {session.ipAddress && (
          <p className="mt-1 font-mono text-xs text-[var(--foreground-muted)]">
            {session.ipAddress}
          </p>
        )}
      </td>

      <td className="whitespace-nowrap px-4 py-3 text-sm text-[var(--foreground-secondary)]">
        <time dateTime={session.lastActivityAt}>
          {formatDateTime(session.lastActivityAt)}
        </time>
      </td>

      <td className="whitespace-nowrap px-4 py-3 text-sm text-[var(--foreground-secondary)]">
        <time dateTime={session.expiresAt}>
          {formatDateTime(session.expiresAt)}
        </time>
      </td>

      <td className="px-4 py-3 text-right">
        <div className="flex items-center justify-end gap-2">
          <Link
            href={ADMIN_ROUTES.SESSION(session.publicId)}
            className="text-sm font-medium text-[var(--brand)] hover:underline"
          >
            View
          </Link>

          <SessionActionsMenu
            session={session}
            onRevoke={onRevoke}
            onExpire={onExpire}
            disabled={actionsDisabled}
          />
        </div>
      </td>
    </tr>
  );
}