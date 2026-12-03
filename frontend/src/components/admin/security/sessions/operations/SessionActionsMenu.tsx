'use client';

import type {
  AdminSession,
} from '@/features/admin/security/sessions/models/admin-session.model';

import {
  AdminSessionStatus,
} from '@/features/admin/security/sessions/models/admin-session.enums';

export interface SessionActionsMenuProps {
  readonly session: AdminSession;
  readonly onRevoke: (session: AdminSession) => void;
  readonly onExpire: (session: AdminSession) => void;
  readonly disabled?: boolean;
}

export function SessionActionsMenu({
  session,
  onRevoke,
  onExpire,
  disabled = false,
}: SessionActionsMenuProps) {
  const canManage = session.status === AdminSessionStatus.ACTIVE;

  if (!canManage) {
    return (
      <span className="text-xs text-[var(--foreground-muted)]">
        No actions available
      </span>
    );
  }

  return (
    <details className="group relative inline-block text-left">
      <summary
        aria-label="Session actions"
        className="inline-flex min-h-9 cursor-pointer list-none items-center gap-2 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] px-3 text-sm font-medium text-[var(--foreground-secondary)] transition-colors hover:bg-[var(--background-subtle)] focus-visible:outline-2 focus-visible:outline-[var(--brand)] focus-visible:outline-offset-2 [&::-webkit-details-marker]:hidden"
      >
        Actions

        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="currentColor"
          className="h-4 w-4 transition-transform group-open:rotate-180"
        >
          <path
            fillRule="evenodd"
            d="M5.22 7.22a.75.75 0 0 1 1.06 0L10 10.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 8.28a.75.75 0 0 1 0-1.06Z"
            clipRule="evenodd"
          />
        </svg>
      </summary>

      <div className="absolute right-0 z-20 mt-2 w-48 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] p-1 shadow-[var(--shadow-lg)]">
        <button
          type="button"
          disabled={disabled}
          onClick={(event) => {
            event.currentTarget
              .closest('details')
              ?.removeAttribute('open');

            onExpire(session);
          }}
          className="flex min-h-10 w-full items-center rounded px-3 text-left text-sm text-[var(--foreground)] hover:bg-[var(--background-subtle)] disabled:cursor-not-allowed disabled:opacity-50"
        >
          Expire session
        </button>

        <button
          type="button"
          disabled={disabled}
          onClick={(event) => {
            event.currentTarget
              .closest('details')
              ?.removeAttribute('open');

            onRevoke(session);
          }}
          className="flex min-h-10 w-full items-center rounded px-3 text-left text-sm font-medium text-[var(--danger)] hover:bg-[var(--danger-soft)] disabled:cursor-not-allowed disabled:opacity-50"
        >
          Revoke session
        </button>
      </div>
    </details>
  );
}