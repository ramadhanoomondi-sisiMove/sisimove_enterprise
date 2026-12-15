
'use client';

import { useRouter } from 'next/navigation';
import { AlertTriangle } from 'lucide-react';
import { ErrorState } from '@/components/ui';

interface AdminAuditEventDetailsErrorProps {
  readonly error: Error & { readonly digest?: string };
  readonly reset: () => void;
}

export default function AdminAuditEventDetailsError({
  reset,
}: AdminAuditEventDetailsErrorProps) {
  const router = useRouter();

  return (
    <div className="flex min-h-[360px] items-center justify-center">
      <ErrorState
        icon={<AlertTriangle className="h-6 w-6" />}
        title="Unable to load audit event"
        description="This audit event could not be loaded. It may be temporarily unavailable. You can retry or return to the events directory."
        retryAction={{
          label: 'Try again',
          onClick: reset,
        }}
        secondaryAction={{
          label: 'Back to audit events',
          onClick: () => router.push('/admin/audit-log/events'),
        }}
      />
    </div>
  );
}
