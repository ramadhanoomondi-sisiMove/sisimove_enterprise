
import { AdminPlatformOwnershipLoadingState } from '@/features/admin/platform-ownership/components/shared';

export default function AdminPlatformOwnershipChangeRequestDetailsLoading() {
  return (
    <div className="mx-auto w-full max-w-7xl">
      <AdminPlatformOwnershipLoadingState
        label="Loading change request details..."
        showDetails
      />
    </div>
  );
}
