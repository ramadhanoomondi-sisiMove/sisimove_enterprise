
'use client';

import {
  BadgeCheck,
  CircleAlert,
  Clock3,
  ShieldX,
} from 'lucide-react';

import { Badge } from '@/components/ui';

export type AdminPlatformOwnerVerificationStatus =
  | 'verified'
  | 'unverified'
  | 'pending'
  | 'failed';

export interface AdminPlatformOwnerVerificationBadgeProps {
  status: AdminPlatformOwnerVerificationStatus;
  size?: 'sm' | 'md';
}

const verificationPresentation = {
  verified: {
    label: 'Verified',
    variant: 'success',
    icon: BadgeCheck,
  },
  unverified: {
    label: 'Unverified',
    variant: 'default',
    icon: CircleAlert,
  },
  pending: {
    label: 'Verification pending',
    variant: 'warning',
    icon: Clock3,
  },
  failed: {
    label: 'Verification failed',
    variant: 'danger',
    icon: ShieldX,
  },
} as const;

export function AdminPlatformOwnerVerificationBadge({
  status,
  size = 'md',
}: AdminPlatformOwnerVerificationBadgeProps) {
  const presentation = verificationPresentation[status];
  const Icon = presentation.icon;

  return (
    <Badge
      variant={presentation.variant}
      size={size}
      leadingContent={<Icon aria-hidden="true" className="h-3.5 w-3.5" />}
    >
      {presentation.label}
    </Badge>
  );
}
