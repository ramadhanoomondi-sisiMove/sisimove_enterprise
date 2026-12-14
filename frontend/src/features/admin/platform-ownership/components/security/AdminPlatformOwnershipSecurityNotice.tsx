
'use client';

import type { ReactNode } from 'react';

import {
  AlertTriangle,
  Info,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';

import { Badge, Card } from '@/components/ui';

export type AdminPlatformOwnershipSecurityNoticeVariant =
  | 'info'
  | 'warning'
  | 'danger'
  | 'success';

export interface AdminPlatformOwnershipSecurityNoticeProps {
  title: string;
  description: string;
  variant?: AdminPlatformOwnershipSecurityNoticeVariant;
  children?: ReactNode;
  className?: string;
}

const noticePresentation = {
  info: {
    label: 'Information',
    badgeVariant: 'brand',
    icon: Info,
    iconClassName: 'text-[var(--brand)]',
  },
  warning: {
    label: 'Caution',
    badgeVariant: 'warning',
    icon: AlertTriangle,
    iconClassName: 'text-[var(--warning)]',
  },
  danger: {
    label: 'Security warning',
    badgeVariant: 'danger',
    icon: ShieldAlert,
    iconClassName: 'text-[var(--danger)]',
  },
  success: {
    label: 'Protected',
    badgeVariant: 'success',
    icon: ShieldCheck,
    iconClassName: 'text-[var(--success)]',
  },
} as const;

export function AdminPlatformOwnershipSecurityNotice({
  title,
  description,
  variant = 'info',
  children,
  className,
}: AdminPlatformOwnershipSecurityNoticeProps) {
  const presentation = noticePresentation[variant];
  const Icon = presentation.icon;

  return (
    <Card
      padding="md"
      className={['min-w-0', className].filter(Boolean).join(' ')}
    >
      <div className="flex items-start gap-3">
        <span className="mt-0.5 shrink-0">
          <Icon
            aria-hidden="true"
            className={`h-5 w-5 ${presentation.iconClassName}`}
          />
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-sm font-semibold text-[var(--foreground)]">
              {title}
            </h3>

            <Badge variant={presentation.badgeVariant} size="sm">
              {presentation.label}
            </Badge>
          </div>

          <p className="mt-1 text-sm leading-6 text-[var(--foreground-secondary)]">
            {description}
          </p>

          {children && (
            <div className="mt-3 text-sm text-[var(--foreground-secondary)]">
              {children}
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}
