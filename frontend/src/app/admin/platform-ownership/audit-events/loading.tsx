
import { AdminPlatformOwnershipLoadingState } from '@/features/admin/platform-ownership/components/shared';

export default function AdminPlatformOwnershipAuditEventsLoading() {
  return (
    <div className="mx-auto w-full max-w-7xl">
      <AdminPlatformOwnershipLoadingState
        label="Loading ownership audit events..."
        showDetails
      />
    </div>
  );
}
