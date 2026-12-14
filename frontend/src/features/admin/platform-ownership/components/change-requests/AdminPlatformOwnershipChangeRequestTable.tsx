
'use client';

import { Eye } from 'lucide-react';

import { Button, Card } from '@/components/ui';

import { AdminPlatformOwnershipEmptyState } from '../shared';

import type { AdminPlatformOwnershipChangeRequestModel } from '../../models';

import { AdminPlatformOwnershipChangeRequestStatusBadge } from './AdminPlatformOwnershipChangeRequestStatusBadge';

export interface AdminPlatformOwnershipChangeRequestTableProps {
  requests: AdminPlatformOwnershipChangeRequestModel[];
  onSelectRequest?: (
    request: AdminPlatformOwnershipChangeRequestModel,
  ) => void;
  className?: string;
}

function formatDate(value: string): string {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return 'Date unavailable';
  }

  return new Intl.DateTimeFormat(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(date);
}

export function AdminPlatformOwnershipChangeRequestTable({
  requests,
  onSelectRequest,
  className,
}: AdminPlatformOwnershipChangeRequestTableProps) {
  return (
    <Card
      padding="none"
      className={['min-w-0', className].filter(Boolean).join(' ')}
    >
      <div className="border-b border-[var(--border-subtle)] px-4 py-4 sm:px-5">
        <h3 className="text-sm font-semibold text-[var(--foreground)]">
          Change request records
        </h3>
        <p className="mt-1 text-xs text-[var(--foreground-muted)]">
          Ownership requests and their current review status
        </p>
      </div>

      {requests.length === 0 ? (
        <AdminPlatformOwnershipEmptyState
          title="No change requests found"
          description="There are no ownership change requests matching the current filters."
          className="py-10"
        />
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[var(--border-subtle)] bg-[var(--background-subtle)]">
                <th className="px-5 py-3 text-xs font-semibold text-[var(--foreground-secondary)]">
                  Request
                </th>
                <th className="px-5 py-3 text-xs font-semibold text-[var(--foreground-secondary)]">
                  Proposed owner
                </th>
                <th className="px-5 py-3 text-xs font-semibold text-[var(--foreground-secondary)]">
                  Requested by
                </th>
                <th className="px-5 py-3 text-xs font-semibold text-[var(--foreground-secondary)]">
                  Status
                </th>
                <th className="px-5 py-3 text-xs font-semibold text-[var(--foreground-secondary)]">
                  Submitted
                </th>
                {onSelectRequest && (
                  <th className="px-5 py-3 text-right text-xs font-semibold text-[var(--foreground-secondary)]">
                    Action
                  </th>
                )}
              </tr>
            </thead>

            <tbody className="divide-y divide-[var(--border-subtle)]">
              {requests.map((request) => (
                <tr
                  key={request.publicId}
                  className="transition-colors hover:bg-[var(--background-subtle)]"
                >
                  <td className="px-5 py-4">
                    <p className="max-w-48 truncate font-mono text-xs text-[var(--foreground)]">
                      {request.publicId}
                    </p>
                    <p className="mt-1 max-w-56 truncate text-xs text-[var(--foreground-muted)]">
                      {request.reason}
                    </p>
                  </td>

                  <td className="max-w-48 break-all px-5 py-4 font-mono text-xs text-[var(--foreground-secondary)]">
                    {request.proposedOwnerIdentityPublicId}
                  </td>

                  <td className="max-w-48 break-all px-5 py-4 font-mono text-xs text-[var(--foreground-secondary)]">
                    {request.requestedByIdentityPublicId}
                  </td>

                  <td className="px-5 py-4">
                    <AdminPlatformOwnershipChangeRequestStatusBadge
                      status={request.status}
                    />
                  </td>

                  <td className="whitespace-nowrap px-5 py-4 text-xs text-[var(--foreground-secondary)]">
                    {formatDate(request.createdAt)}
                  </td>

                  {onSelectRequest && (
                    <td className="px-5 py-4 text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onSelectRequest(request)}
                        leadingIcon={<Eye className="h-4 w-4" />}
                      >
                        View
                      </Button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  );
}
