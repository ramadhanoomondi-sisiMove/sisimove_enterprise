
import { AdminPlatformOwnershipLoadingState } from '@/features/admin/platform-ownership/components/shared';

export default function AdminPlatformOwnershipChangeRequestsLoading() {
  return (
    <div className="mx-auto w-full max-w-7xl">
      <AdminPlatformOwnershipLoadingState
        label="Loading ownership change requests..."
        showDetails
      />
    </div>
  );
}
