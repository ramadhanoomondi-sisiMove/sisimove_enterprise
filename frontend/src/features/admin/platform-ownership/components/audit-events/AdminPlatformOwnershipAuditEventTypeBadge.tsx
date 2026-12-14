
'use client';

import {
  AlertTriangle,
  CheckCircle2,
  Clock3,
  ShieldCheck,
  ShieldX,
  UserRound,
  XCircle,
  type LucideIcon,
} from 'lucide-react';

import { Badge } from '@/components/ui';

import { AdminPlatformOwnershipAuditEventType } from '../../models';

type AuditEventPresentation = {
  label: string;
  variant: 'default' | 'brand' | 'success' | 'warning' | 'danger';
  icon: LucideIcon;
};

const eventPresentation: Record<
  AdminPlatformOwnershipAuditEventType,
  AuditEventPresentation
> = {
  [AdminPlatformOwnershipAuditEventType.OWNER_INITIALIZED]: {
    label: 'Owner initialized',
    variant: 'success',
    icon: ShieldCheck,
  },
  [AdminPlatformOwnershipAuditEventType.OWNER_IDENTITY_UPDATED]: {
    label: 'Owner identity updated',
    variant: 'brand',
    icon: UserRound,
  },
  [AdminPlatformOwnershipAuditEventType.OWNERSHIP_CHANGE_REQUESTED]: {
    label: 'Change requested',
    variant: 'warning',
    icon: Clock3,
  },
  [AdminPlatformOwnershipAuditEventType.OWNERSHIP_CHANGE_APPROVED]: {
    label: 'Change approved',
    variant: 'success',
    icon: CheckCircle2,
  },
  [AdminPlatformOwnershipAuditEventType.OWNERSHIP_CHANGE_REJECTED]: {
    label: 'Change rejected',
    variant: 'danger',
    icon: ShieldX,
  },
  [AdminPlatformOwnershipAuditEventType.OWNERSHIP_CHANGE_CANCELLED]: {
    label: 'Change cancelled',
    variant: 'default',
    icon: XCircle,
  },
  [AdminPlatformOwnershipAuditEventType.OWNERSHIP_TRANSFER_COMPLETED]: {
    label: 'Transfer completed',
    variant: 'success',
    icon: CheckCircle2,
  },
  [AdminPlatformOwnershipAuditEventType.OWNERSHIP_RECOVERY_INITIATED]: {
    label: 'Recovery initiated',
    variant: 'warning',
    icon: AlertTriangle,
  },
  [AdminPlatformOwnershipAuditEventType.OWNERSHIP_RECOVERY_COMPLETED]: {
    label: 'Recovery completed',
    variant: 'success',
    icon: ShieldCheck,
  },
  [AdminPlatformOwnershipAuditEventType.OWNERSHIP_PROTECTION_VIOLATION]: {
    label: 'Protection violation',
    variant: 'danger',
    icon: ShieldX,
  },
};

export interface AdminPlatformOwnershipAuditEventTypeBadgeProps {
  type: AdminPlatformOwnershipAuditEventType;
  showIcon?: boolean;
  size?: 'sm' | 'md';
}

export function AdminPlatformOwnershipAuditEventTypeBadge({
  type,
  showIcon = true,
  size = 'sm',
}: AdminPlatformOwnershipAuditEventTypeBadgeProps) {
  const presentation = eventPresentation[type];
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
