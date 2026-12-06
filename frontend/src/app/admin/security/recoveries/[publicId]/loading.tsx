
// =============================================================================
// sisiMove Admin — Recovery Details Loading State
// =============================================================================

import {
  RecoveryPageContainer,
} from '@/components/admin/security/recoveries/layout';

import {
  RecoveryLoadingState,
} from '@/components/admin/security/recoveries/shared';

// =============================================================================
// Loading
// =============================================================================

export default function AdminRecoveryDetailsLoading() {
  return (
    <RecoveryPageContainer className="py-6">
      <div className="space-y-6">
        <div className="space-y-2">
          <div className="h-7 w-48 animate-pulse rounded-md bg-[var(--background-muted)]" />

          <div className="h-4 w-80 max-w-full animate-pulse rounded-md bg-[var(--background-muted)]" />
        </div>

        <RecoveryLoadingState variant="detail" />
      </div>
    </RecoveryPageContainer>
  );
}
