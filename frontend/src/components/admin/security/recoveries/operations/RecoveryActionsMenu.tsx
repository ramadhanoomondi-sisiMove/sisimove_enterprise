'use client';

import { Button } from '@/components/ui';
import type { AdminRecovery } from '@/features/admin/security/recoveries/models';

export type RecoveryAction =
  | 'complete'
  | 'cancel'
  | 'expire';

interface RecoveryActionsMenuProps {
  recovery: AdminRecovery;
  onAction: (action: RecoveryAction) => void;
  disabled?: boolean;
}

export function RecoveryActionsMenu({
  recovery,
  onAction,
  disabled = false,
}: RecoveryActionsMenuProps) {
  const canManage = recovery.status === 'PENDING';

  if (!canManage) return null;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button
        size="sm"
        variant="primary"
        disabled={disabled}
        onClick={() => onAction('complete')}
      >
        Complete
      </Button>

      <Button
        size="sm"
        variant="outline"
        disabled={disabled}
        onClick={() => onAction('cancel')}
      >
        Cancel
      </Button>

      <Button
        size="sm"
        variant="outline"
        disabled={disabled}
        onClick={() => onAction('expire')}
      >
        Evaluate expiry
      </Button>
    </div>
  );
}