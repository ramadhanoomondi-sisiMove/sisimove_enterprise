import type { HTMLAttributes } from 'react';

import { cn } from '@/foundation/utils/cn';

export interface RolePermissionPublicIdProps
  extends HTMLAttributes<HTMLSpanElement> {
  publicId: string;
}

export function RolePermissionPublicId({
  publicId,
  className,
  ...props
}: RolePermissionPublicIdProps) {
  return (
    <span
      {...props}
      className={cn(
        'break-all font-mono text-xs text-[var(--foreground-muted)]',
        className,
      )}
    >
      {publicId}
    </span>
  );
}