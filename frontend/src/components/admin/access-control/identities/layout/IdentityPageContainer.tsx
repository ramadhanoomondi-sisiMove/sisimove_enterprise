
import type {
  HTMLAttributes,
  ReactNode,
} from 'react';

import { Container } from '@/components/ui';

interface IdentityPageContainerProps
  extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  readonly children: ReactNode;
  readonly containerSize?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
}

export function IdentityPageContainer({
  children,
  containerSize = '2xl',
  className,
  ...props
}: IdentityPageContainerProps) {
  return (
    <main
      {...props}
      className={[
        'page-shell',
        'py-6',
        'sm:py-8',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <Container size={containerSize}>
        <div className="flex flex-col gap-8">
          {children}
        </div>
      </Container>
    </main>
  );
}

export default IdentityPageContainer;
