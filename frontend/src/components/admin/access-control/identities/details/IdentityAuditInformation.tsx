
'use client';

import type {
  AdminIdentity,
} from '@/features/admin/access-control/identities/models/admin-identity.model';

import {
  Card,
} from '@/components/ui';

import {
  IdentityDate,
} from '../shared';

export interface IdentityAuditInformationProps {
  readonly identity: AdminIdentity;
}

export function IdentityAuditInformation({
  identity,
}: IdentityAuditInformationProps) {
  return (
    <Card className="space-y-4 p-5">
      <div>
        <h3 className="text-sm font-semibold text-[var(--foreground)]">
          Audit Information
        </h3>
        <p className="mt-1 text-sm text-[var(--foreground-muted)]">
          Record creation and latest update timestamps.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <p className="text-xs text-[var(--foreground-muted)]">
            Created at
          </p>
          <div className="mt-1 text-sm text-[var(--foreground)]">
            <IdentityDate
              value={identity.createdAt}
              format="datetime"
            />
          </div>
        </div>

        <div>
          <p className="text-xs text-[var(--foreground-muted)]">
            Last updated
          </p>
          <div className="mt-1 text-sm text-[var(--foreground)]">
            <IdentityDate
              value={identity.updatedAt}
              format="datetime"
            />
          </div>
        </div>
      </div>
    </Card>
  );
}
