
'use client';

import type {
  AdminIdentity,
} from '@/features/admin/access-control/identities/models/admin-identity.model';

import {
  Card,
} from '@/components/ui';

import {
  IdentityEmail,
  IdentityPhoneNumber,
} from '../shared';

export interface IdentityContactPanelProps {
  readonly identity: AdminIdentity;
}

export function IdentityContactPanel({
  identity,
}: IdentityContactPanelProps) {
  return (
    <Card className="space-y-4 p-5">
      <div>
        <h3 className="text-sm font-semibold text-[var(--foreground)]">
          Contact Information
        </h3>
        <p className="mt-1 text-sm text-[var(--foreground-muted)]">
          Registered identity contact details.
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <p className="text-xs text-[var(--foreground-muted)]">
            Email address
          </p>
          <div className="mt-1">
            <IdentityEmail email={identity.email} />
          </div>
        </div>

        <div>
          <p className="text-xs text-[var(--foreground-muted)]">
            Phone number
          </p>
          <div className="mt-1">
            <IdentityPhoneNumber phoneNumber={identity.phoneNumber} />
          </div>
        </div>
      </div>
    </Card>
  );
}
