
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Admin Audit Log Error Boundary
// -----------------------------------------------------------------------------
//
// Provides error recovery for the Admin Audit Log route.
//
// Responsibilities:
// - Display a consistent Audit Log error state.
// - Communicate that the requested page could not be loaded.
// - Allow the administrator to retry the failed route.
// - Provide navigation back to the Audit Log overview.
// - Use shared sisiMove design-system error presentation.
//
// Security:
// - Do not expose internal exception messages.
// - Do not expose database errors or stack traces.
// - Do not expose sensitive audit event information.
//
// This component does NOT:
// - Perform API requests.
// - Modify audit records.
// - Replace backend error handling.
// - Perform administrator permission checks.
//
// -----------------------------------------------------------------------------

// =============================================================================
// Dependencies
// =============================================================================

import {
  useRouter,
} from 'next/navigation';

import {
  AlertTriangle,
} from 'lucide-react';

// =============================================================================
// UI Components
// =============================================================================

import {
  ErrorState,
} from '@/components/ui';

// =============================================================================
// Routing
// =============================================================================

import {
  ADMIN_ROUTES,
} from '@/foundation/routing/admin-routes';

// =============================================================================
// Types
// =============================================================================

interface AdminAuditLogErrorProps {
  readonly error: Error & {
    readonly digest?: string;
  };

  readonly reset: () => void;
}

// =============================================================================
// Error Boundary
// =============================================================================

export default function AdminAuditLogError({
  reset,
}: AdminAuditLogErrorProps) {
  // ---------------------------------------------------------------------------
  // Navigation
  // ---------------------------------------------------------------------------

  const router = useRouter();

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <div className="flex min-h-[360px] w-full items-center justify-center">
      <div className="w-full max-w-2xl">
        <ErrorState
          icon={
            <AlertTriangle
              className="h-6 w-6"
              aria-hidden="true"
            />
          }
          title="Unable to load Audit Log"
          description="We could not load the Audit Log page. This may be caused by a temporary application or connectivity issue. Please try again."
          retryAction={{
            label: 'Try again',
            variant: 'primary',
            onClick: reset,
          }}
          secondaryAction={{
            label: 'Back to Audit Log overview',
            variant: 'outline',
            onClick: () => {
              router.push(ADMIN_ROUTES.AUDIT_LOG);
            },
          }}
        />
      </div>
    </div>
  );
}
