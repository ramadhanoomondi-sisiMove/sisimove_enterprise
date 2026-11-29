
import {
  ErrorState,
  type ErrorStateProps,
} from '@/components/ui';

// -----------------------------------------------------------------------------
// sisiMove Admin — Settlement Error State
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Provide settlement-specific default error messaging.
// - Reuse the shared ErrorState presentation primitive.
// - Allow consumers to override defaults and supply recovery actions.
//
// Architecture:
// - No duplicated error-state styling.
// - No API or business logic.
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

export type SettlementErrorStateProps = ErrorStateProps;

// -----------------------------------------------------------------------------
// Settlement Error State
// -----------------------------------------------------------------------------

export function SettlementErrorState({
  title = 'Unable to load settlements',
  description = 'An error occurred while retrieving financial settlement data.',
  ...props
}: SettlementErrorStateProps) {
  return (
    <ErrorState
      title={title}
      description={description}
      {...props}
    />
  );
}
