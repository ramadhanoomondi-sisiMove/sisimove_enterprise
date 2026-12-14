
'use client';

import { AdminPlatformOwnershipSecurityNotice } from '../security';

export interface AdminPlatformOwnerProtectionNoticeProps {
  recoveryInProgress: boolean;
  className?: string;
}

export function AdminPlatformOwnerProtectionNotice({
  recoveryInProgress,
  className,
}: AdminPlatformOwnerProtectionNoticeProps) {
  if (recoveryInProgress) {
    return (
      <AdminPlatformOwnershipSecurityNotice
        variant="warning"
        title="Ownership recovery in progress"
        description="A platform ownership recovery process is currently in progress. Ownership-sensitive operations should remain restricted until the recovery process has been completed and verified."
        className={className}
      />
    );
  }

  return (
    <AdminPlatformOwnershipSecurityNotice
      variant="success"
      title="Platform ownership protection"
      description="The platform has a designated owner. Ordinary administrator permissions must not be treated as authority to replace the owner, transfer ownership, or disable ownership protection."
      className={className}
    />
  );
}
