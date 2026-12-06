
'use client';

// =============================================================================
// sisiMove Admin — Recovery Details Route Error
// =============================================================================
//
// Responsibilities:
// - Handle unexpected errors in the Recovery Details route.
// - Display a recovery-specific error message.
// - Allow the user to retry rendering the route.
//
// =============================================================================

import {
  Button,
} from '@/components/ui';

import {
  RecoveryPageContainer,
} from '@/components/admin/security/recoveries/layout';

import {
  RecoveryInlineAlert,
} from '@/components/admin/security/recoveries';

// =============================================================================
// Props
// =============================================================================

interface AdminRecoveryDetailsErrorProps {
  error: Error & {
    digest?: string;
  };

  reset: () => void;
}

// =============================================================================
// Error
// =============================================================================

export default function AdminRecoveryDetailsError({
  error,
  reset,
}: AdminRecoveryDetailsErrorProps) {
  const description =
    error.message?.trim() ||
    'An unexpected error occurred while displaying recovery information.';

  return (
    <RecoveryPageContainer className="py-6">
      <div className="space-y-6">
        <div className="space-y-1">
          <h1 className="text-xl font-semibold text-[var(--foreground)]">
            Recovery Details
          </h1>

          <p className="text-sm text-[var(--foreground-muted)]">
            Review the details and lifecycle information of a recovery request.
          </p>
        </div>

        <RecoveryInlineAlert
          tone="danger"
          title="Unable to display recovery details"
          description={description}
        />

        <div>
          <Button
            size="sm"
            variant="outline"
            onClick={reset}
          >
            Try again
          </Button>
        </div>
      </div>
    </RecoveryPageContainer>
  );
}
