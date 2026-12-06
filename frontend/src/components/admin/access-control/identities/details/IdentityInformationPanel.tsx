
'use client';

import type {
  AdminIdentity,
} from '@/features/admin/access-control/identities/models/admin-identity.model';

import {
  Card,
} from '@/components/ui';

import {
  IdentityPublicId,
  IdentityStatusBadge,
} from '../shared';

export interface IdentityInformationPanelProps {
  readonly identity: AdminIdentity;
}

export function IdentityInformationPanel({
  identity,
}: IdentityInformationPanelProps) {
  return (
    <Card className="space-y-4 p-5">
      <div>
        <h3 className="text-sm font-semibold text-[var(--foreground)]">
          Identity Information
        </h3>
        <p className="mt-1 text-sm text-[var(--foreground-muted)]">
          Core identity record and account status.
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <p className="text-xs text-[var(--foreground-muted)]">
            Public ID
          </p>
          <div className="mt-1">
            <IdentityPublicId publicId={identity.publicId} />
          </div>
        </div>

        <div>
          <p className="text-xs text-[var(--foreground-muted)]">
            Account status
          </p>
          <div className="mt-1">
            <IdentityStatusBadge status={identity.status} />
          </div>
        </div>
      </div>
    </Card>
  );
}
