import type {
  AdminSession,
} from '@/features/admin/security/sessions/models/admin-session.model';

import { SessionEmptyState } from '../shared';

import { SessionTableRow } from './SessionTableRow';

export interface SessionTableProps {
  readonly sessions: readonly AdminSession[];
  readonly onRevoke: (session: AdminSession) => void;
  readonly onExpire: (session: AdminSession) => void;
  readonly actionsDisabled?: boolean;
}

const headers = [
  'Session',
  'Identity',
  'Device',
  'Location / IP',
  'Last activity',
  'Expires',
  'Actions',
];

export function SessionTable({
  sessions,
  onRevoke,
  onExpire,
  actionsDisabled = false,
}: SessionTableProps) {
  if (sessions.length === 0) {
    return (
      <SessionEmptyState
        title="No sessions found"
        description="No sessions match the current search and filter criteria. Try adjusting your filters."
      />
    );
  }

  return (
    <div className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)]">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1050px] border-collapse text-left">
          <thead className="bg-[var(--background-subtle)]">
            <tr>
              {headers.map((header) => (
                <th
                  key={header}
                  scope="col"
                  className="whitespace-nowrap px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-muted)]"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {sessions.map((session) => (
              <SessionTableRow
                key={session.publicId}
                session={session}
                onRevoke={onRevoke}
                onExpire={onExpire}
                actionsDisabled={actionsDisabled}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}