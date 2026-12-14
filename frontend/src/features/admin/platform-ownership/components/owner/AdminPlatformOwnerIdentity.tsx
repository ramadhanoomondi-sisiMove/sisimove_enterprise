
'use client';

import { Fingerprint, UserRound } from 'lucide-react';

import { Card } from '@/components/ui';

export interface AdminPlatformOwnerIdentityProps {
  ownerIdentityPublicId: string;
  displayName?: string;
  className?: string;
}

export function AdminPlatformOwnerIdentity({
  ownerIdentityPublicId,
  displayName,
  className,
}: AdminPlatformOwnerIdentityProps) {
  return (
    <Card
      padding="md"
      className={['min-w-0', className].filter(Boolean).join(' ')}
    >
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-[var(--brand-soft)] text-[var(--brand)]">
          <UserRound aria-hidden="true" className="h-5 w-5" />
        </span>

        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
            Platform owner identity
          </p>

          {displayName && (
            <p className="mt-1 text-sm font-semibold text-[var(--foreground)]">
              {displayName}
            </p>
          )}

          <div className="mt-2 flex items-start gap-2">
            <Fingerprint
              aria-hidden="true"
              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--foreground-muted)]"
            />

            <p className="break-all font-mono text-sm text-[var(--foreground-secondary)]">
              {ownerIdentityPublicId}
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
}
