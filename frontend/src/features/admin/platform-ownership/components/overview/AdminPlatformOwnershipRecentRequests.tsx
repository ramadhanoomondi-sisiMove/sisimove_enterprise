
'use client';

import { ArrowRight, ClipboardList } from 'lucide-react';

import { Badge, Button, Card } from '@/components/ui';

import { AdminPlatformOwnershipEmptyState } from '../shared';

import {
  AdminPlatformOwnershipChangeRequestStatus,
  type AdminPlatformOwnershipChangeRequestModel,
} from '../../models';

export interface AdminPlatformOwnershipRecentRequestsProps {
  requests: AdminPlatformOwnershipChangeRequestModel[];
  onSelectRequest?: (request: AdminPlatformOwnershipChangeRequestModel) => void;
  onViewAll?: () => void;
  className?: string;
}

const statusPresentation: Record<
  AdminPlatformOwnershipChangeRequestStatus,
  { label: string; variant: 'default' | 'brand' | 'success' | 'warning' | 'danger' }
> = {
  [AdminPlatformOwnershipChangeRequestStatus.PENDING]: {
    label: 'Pending',
    variant: 'warning',
  },
  [AdminPlatformOwnershipChangeRequestStatus.APPROVED]: {
    label: 'Approved',
    variant: 'success',
  },
  [AdminPlatformOwnershipChangeRequestStatus.REJECTED]: {
    label: 'Rejected',
    variant: 'danger',
  },
  [AdminPlatformOwnershipChangeRequestStatus.CANCELLED]: {
    label: 'Cancelled',
    variant: 'default',
  },
  [AdminPlatformOwnershipChangeRequestStatus.EXPIRED]: {
    label: 'Expired',
    variant: 'default',
  },
  [AdminPlatformOwnershipChangeRequestStatus.COMPLETED]: {
    label: 'Completed',
    variant: 'success',
  },
};

function formatDate(value: string): string {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return 'Date unavailable';
  }

  return new Intl.DateTimeFormat(undefined, {
    dateStyle: 'medium',
  }).format(date);
}

export function AdminPlatformOwnershipRecentRequests({
  requests,
  onSelectRequest,
  onViewAll,
  className,
}: AdminPlatformOwnershipRecentRequestsProps) {
  return (
    <Card
      padding="none"
      className={['min-w-0', className].filter(Boolean).join(' ')}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] px-4 py-4 sm:px-5">
        <div>
          <h3 className="text-sm font-semibold text-[var(--foreground)]">
            Recent change requests
          </h3>
          <p className="mt-1 text-xs text-[var(--foreground-muted)]">
            Latest platform ownership change activity
          </p>
        </div>

        {onViewAll && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onViewAll}
            trailingIcon={<ArrowRight className="h-4 w-4" />}
          >
            View all
          </Button>
        )}
      </div>

      {requests.length === 0 ? (
        <AdminPlatformOwnershipEmptyState
          title="No ownership requests"
          description="Ownership change requests will appear here when submitted."
          icon={<ClipboardList className="h-6 w-6" />}
          className="py-10"
        />
      ) : (
        <ul className="divide-y divide-[var(--border-subtle)]">
          {requests.map((request) => {
            const presentation = statusPresentation[request.status];

            return (
              <li key={request.publicId}>
                <div className="flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant={presentation.variant} size="sm">
                        {presentation.label}
                      </Badge>

                      <span className="text-xs text-[var(--foreground-muted)]">
                        {formatDate(request.createdAt)}
                      </span>
                    </div>

                    <p className="mt-2 line-clamp-2 text-sm font-medium text-[var(--foreground)]">
                      {request.reason}
                    </p>

                    <p className="mt-1 break-all text-xs text-[var(--foreground-muted)]">
                      Proposed owner: {request.proposedOwnerIdentityPublicId}
                    </p>
                  </div>

                  {onSelectRequest && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onSelectRequest(request)}
                      trailingIcon={<ArrowRight className="h-4 w-4" />}
                    >
                      Review
                    </Button>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </Card>
  );
}
