'use client';

import { useState } from 'react';

import { SessionOperationConfirmation } from './SessionOperationConfirmation';

import type {
  AdminSession,
} from '@/features/admin/security/sessions/models/admin-session.model';

import {
  AdminSessionRevocationReason,
} from '@/features/admin/security/sessions/models/admin-session.enums';

const REVOCATION_REASONS: ReadonlyArray<{
  readonly value: AdminSessionRevocationReason;
  readonly label: string;
}> = [
  { value: AdminSessionRevocationReason.USER_LOGOUT, label: 'User logout' },
  { value: AdminSessionRevocationReason.PASSWORD_CHANGED, label: 'Password changed' },
  { value: AdminSessionRevocationReason.PASSWORD_RESET, label: 'Password reset' },
  { value: AdminSessionRevocationReason.ACCOUNT_LOCKED, label: 'Account locked' },
  { value: AdminSessionRevocationReason.ACCOUNT_DISABLED, label: 'Account disabled' },
  { value: AdminSessionRevocationReason.DEVICE_REVOKED, label: 'Device revoked' },
  { value: AdminSessionRevocationReason.TOKEN_REUSE, label: 'Token reuse detected' },
  { value: AdminSessionRevocationReason.SESSION_EXPIRED, label: 'Session expired' },
  { value: AdminSessionRevocationReason.SYSTEM, label: 'System action' },
];

export interface SessionRevokeDialogProps {
  readonly open: boolean;
  readonly session: AdminSession;
  readonly isPending?: boolean;
  readonly onConfirm: (
    reason: AdminSessionRevocationReason,
  ) => void;
  readonly onClose: () => void;
}

export function SessionRevokeDialog({
  open,
  session,
  isPending = false,
  onConfirm,
  onClose,
}: SessionRevokeDialogProps) {
  const [reason, setReason] = useState<
    AdminSessionRevocationReason | ''
  >('');

  const handleClose = () => {
    if (isPending) return;

    setReason('');
    onClose();
  };

  const handleConfirm = () => {
    if (!reason || isPending) return;

    onConfirm(reason);
  };

  return (
    <SessionOperationConfirmation
      open={open}
      title="Revoke session"
      description="This action will revoke the selected authenticated session."
      confirmLabel="Revoke session"
      isPending={isPending}
      confirmDisabled={!reason}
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
          htmlFor="session-revocation-reason"
          className="block text-sm font-medium text-[var(--foreground)]"
        >
          Revocation reason
        </label>

        <select
          id="session-revocation-reason"
          value={reason}
          onChange={(event) => {
            setReason(
              event.target.value as AdminSessionRevocationReason | '',
            );
          }}
          disabled={isPending}
          required
          className="min-h-10 w-full rounded-[var(--radius-md)] border border-[var(--border-strong)] bg-[var(--surface)] px-3 text-sm text-[var(--foreground)] outline-none focus:border-[var(--brand)] focus:ring-2 focus:ring-[var(--brand-soft)] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <option value="">Select a reason</option>

          {REVOCATION_REASONS.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>
      </div>

      <p className="text-sm leading-5 text-[var(--danger)]">
        The session will no longer be usable. The user will need to
        authenticate again to establish a new session.
      </p>
    </SessionOperationConfirmation>
  );
}