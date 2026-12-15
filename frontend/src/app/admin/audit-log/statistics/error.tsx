
'use client';

import { useRouter } from 'next/navigation';
import { AlertTriangle } from 'lucide-react';
import { ErrorState } from '@/components/ui';

interface AdminAuditStatisticsErrorProps {
  readonly error: Error & { readonly digest?: string };
  readonly reset: () => void;
}

export default function AdminAuditStatisticsError({
  reset,
}: AdminAuditStatisticsErrorProps) {
  const router = useRouter();

  return (
    <div className="flex min-h-[360px] items-center justify-center">
      <ErrorState
        icon={<AlertTriangle className="h-6 w-6" />}
        title="Unable to load audit statistics"
        description="The Audit Log statistics could not be loaded. Please try again. If the problem continues, return to the Audit Log overview."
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
