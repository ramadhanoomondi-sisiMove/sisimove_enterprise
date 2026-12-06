import type { HTMLAttributes } from 'react';

import { Badge } from '@/components/ui';

import { cn } from '@/foundation/utils/cn';

export interface RolePermissionPermissionReferenceProps
  extends HTMLAttributes<HTMLSpanElement> {
  permissionPublicId: string;
}

export function RolePermissionPermissionReference({
  permissionPublicId,
  className,
  ...props
}: RolePermissionPermissionReferenceProps) {
  return (
    <Badge
      {...props}
      variant="outline"
      size="sm"
      className={cn('font-mono', className)}
    >
      {permissionPublicId}
    </Badge>
  );
}