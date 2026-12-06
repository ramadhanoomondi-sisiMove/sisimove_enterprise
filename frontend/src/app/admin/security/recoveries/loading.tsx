
// -----------------------------------------------------------------------------
// sisiMove Admin — Recovery Page Loading
// -----------------------------------------------------------------------------

import {
  RecoveryPageContainer,
} from '@/components/admin/security/recoveries/layout';

import {
  RecoveryLoadingState,
} from '@/components/admin/security/recoveries/shared';

// =============================================================================
// Loading
// =============================================================================

export default function AdminRecoveriesLoading() {
  return (
    <RecoveryPageContainer className="py-6">
      <div className="space-y-6">

        {/* Page Header Skeleton */}

        <div className="space-y-2">
          <div className="h-7 w-64 animate-pulse rounded-md bg-[var(--background-muted)]" />
          <div className="h-4 w-full max-w-2xl animate-pulse rounded-md bg-[var(--background-muted)]" />
        </div>

        {/* Recovery Overview and Directory Skeleton */}

        <RecoveryLoadingState variant="directory" />

      </div>
    </RecoveryPageContainer>
  );
}
