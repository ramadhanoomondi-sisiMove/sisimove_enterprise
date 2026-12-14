
'use client';

import { Check, X, Ban } from 'lucide-react';

import { Button } from '@/components/ui';

import type { AdminPlatformOwnershipChangeRequestModel } from '../../models';

import { AdminPlatformOwnershipChangeRequestStatus } from '../../models';

export interface AdminPlatformOwnershipChangeRequestActionsProps {
  request: AdminPlatformOwnershipChangeRequestModel;
  onApprove?: () => void;
  onReject?: () => void;
  onCancel?: () => void;
  isApproving?: boolean;
  isRejecting?: boolean;
  isCancelling?: boolean;
  disabled?: boolean;
  className?: string;
}

export function AdminPlatformOwnershipChangeRequestActions({
  request,
  onApprove,
  onReject,
  onCancel,
  isApproving = false,
  isRejecting = false,
  isCancelling = false,
  disabled = false,
  className,
}: AdminPlatformOwnershipChangeRequestActionsProps) {
  const isPending =
    request.status === AdminPlatformOwnershipChangeRequestStatus.PENDING;

  if (!isPending) {
    return null;
  }

  const isBusy = isApproving || isRejecting || isCancelling;

  return (
    <div
      className={[
        'flex flex-wrap items-center gap-2',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {onApprove && (
        <Button
          variant="primary"
          size="sm"
          disabled={disabled || isBusy}
          loading={isApproving}
          onClick={onApprove}
          leadingIcon={<Check className="h-4 w-4" />}
        >
          Approve
        </Button>
      )}

      {onReject && (
        <Button
          variant="danger"
          size="sm"
          disabled={disabled || isBusy}
          loading={isRejecting}
          onClick={onReject}
          leadingIcon={<X className="h-4 w-4" />}
        >
          Reject
        </Button>
      )}

      {onCancel && (
        <Button
          variant="outline"
          size="sm"
          disabled={disabled || isBusy}
          loading={isCancelling}
          onClick={onCancel}
          leadingIcon={<Ban className="h-4 w-4" />}
        >
          Cancel request
        </Button>
      )}
    </div>
  );
}
