
import { AuthenticationLoadingState } from '@/components/admin/security/authentications/shared/AuthenticationLoadingState';

export default function AuthenticationDirectoryLoading() {
  return (
    <main className="page-container min-w-0 py-6">
      <AuthenticationLoadingState
        label="Loading authentication directory..."
      />
    </main>
  );
}
