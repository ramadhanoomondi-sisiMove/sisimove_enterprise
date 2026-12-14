
'use client';

import {
  BadgeCheck,
  Ban,
  Clock3,
  FileCheck2,
  Hourglass,
  XCircle,
} from 'lucide-react';

import { Badge } from '@/components/ui';

import { AdminPlatformOwnershipChangeRequestStatus } from '../../models';

type StatusPresentation = {
  label: string;
  variant: 'default' | 'success' | 'warning' | 'danger' | 'brand';
  icon: typeof Clock3;
};

const statusPresentation: Record<
  AdminPlatformOwnershipChangeRequestStatus,
  StatusPresentation
> = {
  [AdminPlatformOwnershipChangeRequestStatus.PENDING]: {
    label: 'Pending',
    variant: 'warning',
    icon: Clock3,
  },
  [AdminPlatformOwnershipChangeRequestStatus.APPROVED]: {
    label: 'Approved',
    variant: 'success',
    icon: BadgeCheck,
  },
  [AdminPlatformOwnershipChangeRequestStatus.REJECTED]: {
    label: 'Rejected',
    variant: 'danger',
    icon: Ban,
  },
  [AdminPlatformOwnershipChangeRequestStatus.CANCELLED]: {
    label: 'Cancelled',
    variant: 'default',
    icon: XCircle,
  },
  [AdminPlatformOwnershipChangeRequestStatus.EXPIRED]: {
    label: 'Expired',
    variant: 'default',
    icon: Hourglass,
  },
  [AdminPlatformOwnershipChangeRequestStatus.COMPLETED]: {
    label: 'Completed',
    variant: 'brand',
    icon: FileCheck2,
  },
};

export interface AdminPlatformOwnershipChangeRequestStatusBadgeProps {
  status: AdminPlatformOwnershipChangeRequestStatus;
  size?: 'sm' | 'md';
  showIcon?: boolean;
}

export function AdminPlatformOwnershipChangeRequestStatusBadge({
  status,
  size = 'sm',
  showIcon = true,
}: AdminPlatformOwnershipChangeRequestStatusBadgeProps) {
  const presentation = statusPresentation[status];
  const Icon = presentation.icon;

  return (
    <Badge
      variant={presentation.variant}
      size={size}
      leadingContent={
        showIcon ? <Icon aria-hidden="true" className="h-3.5 w-3.5" /> : undefined
      }
    >
      {presentation.label}
    </Badge>
  );
}
