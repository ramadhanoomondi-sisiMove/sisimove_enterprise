// -----------------------------------------------------------------------------
// sisiMove Admin — Settlement Page Container
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Provide the consistent content boundary for settlement pages.
// - Apply the shared responsive container behavior.
// - Keep page content independent from application navigation.
//
// Architecture:
// - Reuse the design-system Container primitive.
// - Do not own page data, routing, or business logic.
// -----------------------------------------------------------------------------

import type {
  ReactNode,
} from 'react';

import {
  Container,
  type ContainerProps,
} from '@/components/ui';

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

export interface SettlementPageContainerProps
  extends Omit<ContainerProps, 'children'> {
  readonly children: ReactNode;
}

// -----------------------------------------------------------------------------
// Settlement Page Container
// -----------------------------------------------------------------------------

export function SettlementPageContainer({
  children,
  size = '2xl',
  padded = true,
  className,
  ...props
}: SettlementPageContainerProps) {
  return (
    <main>
      <Container
        {...props}
        size={size}
        padded={padded}
        className={className}
      >
        {children}
      </Container>
    </main>
  );
}