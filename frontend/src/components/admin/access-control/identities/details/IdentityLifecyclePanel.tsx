
'use client';

import type {
  AdminIdentity,
} from '@/features/admin/access-control/identities/models/admin-identity.model';

import {
  Card,
} from '@/components/ui';

import {
  IdentityDate,
  IdentityStatusBadge,
} from '../shared';

export interface IdentityLifecyclePanelProps {
  readonly identity: AdminIdentity;
}

interface LifecycleTimestampProps {
  readonly label: string;
  readonly value?: string | null;
}

function LifecycleTimestamp({
  label,
  value,
}: LifecycleTimestampProps) {
  return (
    <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-sm text-[var(--foreground-muted)]">
        {label}
      </p>

      <p className="text-sm font-medium text-[var(--foreground)]">
        <IdentityDate
          value={value}
          format="datetime"
        />
      </p>
    </div>
  );
}

export function IdentityLifecyclePanel({
  identity,
}: IdentityLifecyclePanelProps) {
  return (
    <Card className="space-y-5 p-5">
      {/* Header */}

      <div>
        <h3 className="text-sm font-semibold text-[var(--foreground)]">
          Identity Lifecycle
        </h3>

        <p className="mt-1 text-sm text-[var(--foreground-muted)]">
          Current account status and lifecycle timestamps.
        </p>
      </div>

      {/* Current Status */}

      <div className="rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--background-subtle)] p-4">
        <p className="mb-2 text-xs font-medium text-[var(--foreground-muted)]">
          Current lifecycle status
        </p>

        <IdentityStatusBadge
          status={identity.status}
        />
      </div>

      {/* Lifecycle Timestamps */}

      <div className="space-y-4">
        <LifecycleTimestamp
          label="Activated at"
          value={identity.activatedAt}
        />

        <div className="border-t border-[var(--border-subtle)]" />

        <LifecycleTimestamp
          label="Suspended at"
          value={identity.suspendedAt}
        />

        <div className="border-t border-[var(--border-subtle)]" />

        <LifecycleTimestamp
          label="Closed at"
          value={identity.closedAt}
        />
      </div>
    </Card>
  );
}
