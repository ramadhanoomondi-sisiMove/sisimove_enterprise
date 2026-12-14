
'use client';

import {
  Activity,
  Clock3,
  FileCheck2,
  FileText,
} from 'lucide-react';

import { Card } from '@/components/ui';

import type { AdminPlatformOwnershipStatusModel } from '../../models';

export interface AdminPlatformOwnershipOverviewStatsProps {
  status: AdminPlatformOwnershipStatusModel;
  className?: string;
}

export function AdminPlatformOwnershipOverviewStats({
  status,
  className,
}: AdminPlatformOwnershipOverviewStatsProps) {
  const stats = [
    {
      label: 'Change requests',
      value: status.totalChangeRequests,
      description: 'All recorded requests',
      icon: FileText,
    },
    {
      label: 'Pending requests',
      value: status.pendingChangeRequests,
      description: 'Awaiting review',
      icon: Clock3,
    },
    {
      label: 'Approved requests',
      value: status.approvedChangeRequests,
      description: 'Approved for completion',
      icon: FileCheck2,
    },
    {
      label: 'Audit events',
      value: status.totalAuditEvents,
      description: 'Recorded ownership events',
      icon: Activity,
    },
  ];

  return (
    <div
      className={[
        'grid',
        'grid-cols-1',
        'gap-4',
        'sm:grid-cols-2',
        'xl:grid-cols-4',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <Card
            key={stat.label}
            padding="md"
            className="min-w-0"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-sm font-medium text-[var(--foreground-secondary)]">
                  {stat.label}
                </p>

                <p className="mt-2 text-2xl font-semibold tabular-nums text-[var(--foreground)]">
                  {stat.value.toLocaleString()}
                </p>

                <p className="mt-1 text-xs text-[var(--foreground-muted)]">
                  {stat.description}
                </p>
              </div>

              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-[var(--brand-soft)] text-[var(--brand)]">
                <Icon aria-hidden="true" className="h-5 w-5" />
              </span>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
