
'use client';

import { useParams, useRouter } from 'next/navigation';

import { ADMIN_ROUTES } from '@/foundation/routing/admin-routes';

import { AdminPlatformOwnershipChangeRequestDetailsPage } from '@/features/admin/platform-ownership/components/pages/AdminPlatformOwnershipChangeRequestDetailsPage';

export default function AdminPlatformOwnershipChangeRequestDetailsRoute() {
  const params = useParams<{ publicId: string }>();
  const router = useRouter();

  const publicId = params.publicId;

  return (
    <AdminPlatformOwnershipChangeRequestDetailsPage
      publicId={publicId}
      onBack={() => {
        router.push(ADMIN_ROUTES.PLATFORM_OWNERSHIP_CHANGE_REQUESTS);
      }}
    />
  );
}
