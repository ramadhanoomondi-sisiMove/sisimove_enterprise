
'use client';

import { useRouter } from 'next/navigation';

import { ADMIN_ROUTES } from '@/foundation/routing/admin-routes';

import { AdminPlatformOwnershipChangeRequestsPage } from '@/features/admin/platform-ownership/components/pages/AdminPlatformOwnershipChangeRequestsPage';

export default function AdminPlatformOwnershipChangeRequestsRoute() {
  const router = useRouter();

  return (
    <AdminPlatformOwnershipChangeRequestsPage
      onSelectChangeRequest={(publicId) => {
        router.push(
          ADMIN_ROUTES.PLATFORM_OWNERSHIP_CHANGE_REQUEST(publicId),
        );
      }}
    />
  );
}
