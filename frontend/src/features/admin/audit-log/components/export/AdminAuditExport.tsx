
import { useState } from 'react';

import { cn } from '@/foundation/utils/cn';

import type { AdminAuditEventExport } from '../../models';

import { AdminAuditExportHeader } from './AdminAuditExportHeader';
import { AdminAuditExportForm } from './AdminAuditExportForm';
import { AdminAuditExportSummary } from './AdminAuditExportSummary';
import { AdminAuditExportResult } from './AdminAuditExportResult';

export interface AdminAuditExportProps {
  readonly isExporting?: boolean;
  readonly result?: AdminAuditEventExport;
  readonly error?: string;
  readonly className?: string;
  readonly onExport: (request: {
    readonly fromDate: string;
    readonly toDate: string;
    readonly limit: number;
  }) => void | Promise<void>;
}

const DEFAULT_LIMIT = 10_000;

export function AdminAuditExport({
  isExporting = false,
  result,
  error,
  className,
  onExport,
}: AdminAuditExportProps) {
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [limit, setLimit] = useState(DEFAULT_LIMIT);

  const handleSubmit = () => {
    void onExport({
      fromDate,
      toDate,
      limit,
    });
  };

  return (
    <div className={cn('space-y-6', className)}>
      <AdminAuditExportHeader />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(280px,0.8fr)]">
        <div className="space-y-6">
          <AdminAuditExportForm
            fromDate={fromDate}
            toDate={toDate}
            limit={limit}
            onFromDateChange={setFromDate}
            onToDateChange={setToDate}
            onLimitChange={setLimit}
            onSubmit={handleSubmit}
            isExporting={isExporting}
            error={error}
          />
        </div>

        <div className="space-y-6">
          <AdminAuditExportSummary
            fromDate={fromDate}
            toDate={toDate}
            limit={limit}
          />
        </div>
      </div>

      {result && (
        <AdminAuditExportResult result={result} />
      )}
    </div>
  );
}
