
/**
 * -----------------------------------------------------------------------------
 * sisiMove — Journey Management Container
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 * - Provide the shared page container for Journey Management.
 * - Reuse the design-system Container primitive.
 * - Maintain consistent page-level vertical spacing.
 * - Preserve caller-provided container properties and styling.
 *
 * Architecture:
 * - Layout composition only.
 * - Does not duplicate responsive container behavior.
 * - Does not introduce additional dependencies.
 *
 * -----------------------------------------------------------------------------
 */

import {
  Container,
} from '@/components/ui';

import type {
  ContainerProps,
} from '@/components/ui';

// =============================================================================
// Types
// =============================================================================

export type JourneyManagementContainerProps = ContainerProps;

// =============================================================================
// Component
// =============================================================================

export function JourneyManagementContainer({
  size = 'xl',
  padded = true,
  className,
  ...props
}: JourneyManagementContainerProps) {
  return (
    <Container
      {...props}
      size={size}
      padded={padded}
      className={[
        'w-full',
        'py-6 sm:py-8',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    />
  );
}
