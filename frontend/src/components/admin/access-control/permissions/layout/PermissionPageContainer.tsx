import type {
  HTMLAttributes,
} from 'react';

import { cn } from '@/foundation/utils/cn';

export interface PermissionPageContainerProps
  extends HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export function PermissionPageContainer({
  children,
  className,
  ...props
}: PermissionPageContainerProps) {
  return (
    <div
      {...props}
      className={cn(
        'w-full',
        'space-y-6',
        className,
      )}
    >
      {children}
    </div>
  );
}