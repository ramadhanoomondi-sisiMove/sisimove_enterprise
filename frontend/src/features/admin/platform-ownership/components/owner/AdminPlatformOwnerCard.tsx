
'use client';

import { ShieldCheck } from 'lucide-react';

import { Card } from '@/components/ui';

import type {
  AdminPlatformOwnerModel,
  AdminPlatformOwnershipStatusModel,
} from '../../models';

import { AdminPlatformOwnerAppointmentDetails } from './AdminPlatformOwnerAppointmentDetails';
import { AdminPlatformOwnerIdentity } from './AdminPlatformOwnerIdentity';
import {
  AdminPlatformOwnerVerificationBadge,
  type AdminPlatformOwnerVerificationStatus,
} from './AdminPlatformOwnerVerificationBadge';
import { AdminPlatformOwnerProtectionNotice } from './AdminPlatformOwnerProtectionNotice';

export interface AdminPlatformOwnerCardProps {
  owner: AdminPlatformOwnerModel;
  status: AdminPlatformOwnershipStatusModel;
  verificationStatus: AdminPlatformOwnerVerificationStatus;
  displayName?: string;
  className?: string;
}

export function AdminPlatformOwnerCard({
  owner,
  status,
  verificationStatus,
  displayName,
  className,
}: AdminPlatformOwnerCardProps) {
  return (
    <div className={['space-y-4', className].filter(Boolean).join(' ')}>
      <Card padding="lg">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-[var(--brand-soft)] text-[var(--brand)]">
              <ShieldCheck aria-hidden="true" className="h-5 w-5" />
            </span>

            <div>
              <h2 className="text-base font-semibold text-[var(--foreground)]">
                Designated platform owner
              </h2>

              <p className="mt-1 text-sm text-[var(--foreground-secondary)]">
                The permanent owner identity recorded for sisiMove.
              </p>
            </div>
          </div>

          <AdminPlatformOwnerVerificationBadge
            status={verificationStatus}
          />
        </div>

        <div className="mt-5">
          <AdminPlatformOwnerIdentity
            ownerIdentityPublicId={owner.ownerIdentityPublicId}
            displayName={displayName}
          />
        </div>
      </Card>

      <AdminPlatformOwnerAppointmentDetails owner={owner} />

      <AdminPlatformOwnerProtectionNotice
        recoveryInProgress={status.recoveryInProgress}
      />
    </div>
  );
}
