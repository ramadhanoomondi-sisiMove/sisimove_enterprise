
'use client';

import { useRouter } from 'next/navigation';
import { AlertTriangle } from 'lucide-react';
import { ErrorState } from '@/components/ui';

interface AdminAuditEventsErrorProps {
  readonly error: Error & { readonly digest?: string };
  readonly reset: () => void;
}

export default function AdminAuditEventsError({
  reset,
}: AdminAuditEventsErrorProps) {
  const router = useRouter();

  return (
    <div className="flex min-h-[360px] items-center justify-center">
      <ErrorState
        icon={<AlertTriangle className="h-6 w-6" />}
        title="Unable to load audit events"
        description="The audit events could not be loaded. Please try again. If the problem continues, return to the Audit Log overview."
        retryAction={{
          label: 'Try again',
          onClick: reset,
        }}
        secondaryAction={{
          label: 'Back to Audit Log',
          onClick: () => router.push('/admin/audit-log'),
        }}
      />
    </div>
  );
}
