import type { ReactNode } from 'react';

import { Container } from '@/components/ui';

export interface RolePageContainerProps {
  readonly children: ReactNode;
  readonly className?: string;
}

export function RolePageContainer({
  children,
  className,
}: RolePageContainerProps) {
  return (
    <Container
      size="2xl"
      className={[
        'space-y-6',
        'py-6',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </Container>
  );
}