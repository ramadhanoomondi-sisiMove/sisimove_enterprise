
'use client';

import type { ReactNode } from 'react';

import {
  Button,
  type ButtonProps,
} from '@/components/ui';

export interface AdminPlatformOwnershipProtectedActionProps
  extends Omit<
    ButtonProps,
    'children' | 'disabled' | 'loading' | 'onClick'
  > {
  children: ReactNode;
  isAuthorized: boolean;
  isLoading?: boolean;
  disabled?: boolean;
  disabledReason?: string;
  onClick?: ButtonProps['onClick'];
  className?: string;
}

export function AdminPlatformOwnershipProtectedAction({
  children,
  isAuthorized,
  isLoading = false,
  disabled = false,
  disabledReason,
  onClick,
  className,
  ...buttonProps
}: AdminPlatformOwnershipProtectedActionProps) {
  const isBlocked = !isAuthorized || disabled || isLoading;

  const reason = !isAuthorized
    ? disabledReason ??
      'You are not authorized to perform this ownership action.'
    : disabled
      ? disabledReason
      : undefined;

  return (
    <div className="flex flex-col items-start gap-2">
      <Button
        {...buttonProps}
        type={buttonProps.type ?? 'button'}
        disabled={isBlocked}
        loading={isLoading}
        onClick={isBlocked ? undefined : onClick}
        aria-disabled={isBlocked}
        title={reason}
        className={className}
      >
        {children}
      </Button>

      {reason && (
        <p
          className="text-xs text-[var(--foreground-muted)]"
          role="note"
        >
          {reason}
        </p>
      )}
    </div>
  );
}
