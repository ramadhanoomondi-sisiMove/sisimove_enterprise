import type { HTMLAttributes } from 'react';

import { Container } from '@/components/ui';

export interface RolePermissionPageContainerProps
  extends HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export function RolePermissionPageContainer({
  children,
  className,
  ...props
}: RolePermissionPageContainerProps) {
  return (
    <Container
      {...props}
      size="2xl"
      className={className}
    >
      {children}
    </Container>
  );
}