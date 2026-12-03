'use client';

import { useState } from 'react';

import { SessionOperationConfirmation } from './SessionOperationConfirmation';

import type {
  AdminSession,
} from '@/features/admin/security/sessions/models/admin-session.model';

function getLocalDateTimeValue(): string {
  const date = new Date();
  const offset = date.getTimezoneOffset() * 60_000;

  return new Date(date.getTime() - offset)
    .toISOString()
    .slice(0, 16);
}

export interface SessionExpireDialogProps {
  readonly open: boolean;
  readonly session: AdminSession;
  readonly isPending?: boolean;
  readonly onConfirm: (referenceDate: string) => void;
  readonly onClose: () => void;
}

export function SessionExpireDialog({
  open,
  session,
  isPending = false,
  onConfirm,
  onClose,
}: SessionExpireDialogProps) {
  const [referenceDate, setReferenceDate] = useState(
    getLocalDateTimeValue,
  );

  const handleClose = () => {
    if (isPending) return;

    setReferenceDate(getLocalDateTimeValue());
    onClose();
  };

  const handleConfirm = () => {
    if (!referenceDate || isPending) return;

    const parsedDate = new Date(referenceDate);

    if (Number.isNaN(parsedDate.getTime())) return;

    onConfirm(parsedDate.toISOString());
  };

  return (
    <SessionOperationConfirmation
      open={open}
      title="Expire session"
      description="Confirm the reference date used to expire this session."
      confirmLabel="Expire session"
      isPending={isPending}
      confirmDisabled={!referenceDate}
      onConfirm={handleConfirm}
      onClose={handleClose}
    >
      <div className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--background-subtle)] p-3">
        <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
          Session
        </p>
        <p className="mt-1 break-all font-mono text-sm text-[var(--foreground)]">
          {session.publicId}
        </p>
      </div>

      <div className="space-y-2">
        <label
          htmlFor="session-expiry-reference-date"
          className="block text-sm font-medium text-[var(--foreground)]"
        >
          Reference date and time
        </label>

        <input
          id="session-expiry-reference-date"
          type="datetime-local"
          value={referenceDate}
          onChange={(event) => setReferenceDate(event.target.value)}
          disabled={isPending}
          required
          className="min-h-10 w-full rounded-[var(--radius-md)] border border-[var(--border-strong)] bg-[var(--surface)] px-3 text-sm text-[var(--foreground)] outline-none focus:border-[var(--brand)] focus:ring-2 focus:ring-[var(--brand-soft)] disabled:cursor-not-allowed disabled:opacity-60"
        />
      </div>

      <p className="text-sm leading-5 text-[var(--warning)]">
        Expiring a session changes its lifecycle status. This operation
        should only be used when an explicit expiry action is required.
      </p>
    </SessionOperationConfirmation>
  );
}