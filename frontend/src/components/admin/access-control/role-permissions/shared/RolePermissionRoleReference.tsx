import type { HTMLAttributes } from 'react';

import { Badge } from '@/components/ui';

import { cn } from '@/foundation/utils/cn';

export interface RolePermissionRoleReferenceProps
  extends HTMLAttributes<HTMLSpanElement> {
  rolePublicId: string;
}

export function RolePermissionRoleReference({
  rolePublicId,
  className,
  ...props
}: RolePermissionRoleReferenceProps) {
  return (
    <Badge
      {...props}
      variant="brand"
      size="sm"
      className={cn('font-mono', className)}
    >
      {rolePublicId}
    </Badge>
  );
}