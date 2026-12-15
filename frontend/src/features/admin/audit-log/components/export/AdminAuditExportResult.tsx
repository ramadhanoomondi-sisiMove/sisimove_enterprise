
import {
  AlertTriangle,
  CheckCircle2,
  FileSpreadsheet,
  ListChecks,
} from 'lucide-react';

import { cn } from '@/foundation/utils/cn';

import type { AdminAuditEventExport } from '../../models';

export interface AdminAuditExportResultProps {
  readonly result: AdminAuditEventExport;
  readonly className?: string;
}

interface ResultMetricProps {
  readonly label: string;
  readonly value: number;
  readonly description: string;
  readonly icon: React.ReactNode;
}

function ResultMetric({
  label,
  value,
  description,
  icon,
}: ResultMetricProps) {
  return (
    <div className="rounded-lg border border-border bg-card p-4">
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm font-medium text-muted-foreground">
          {label}
        </span>

        <span className="text-muted-foreground">{icon}</span>
      </div>

      <p className="mt-2 text-2xl font-semibold tabular-nums text-foreground">
        {value.toLocaleString('en-KE')}
      </p>

      <p className="mt-1 text-xs text-muted-foreground">
        {description}
      </p>
    </div>
  );
}

export function AdminAuditExportResult({
  result,
  className,
}: AdminAuditExportResultProps) {
  const isTruncated = result.truncated;

  return (
    <section
      aria-labelledby="audit-export-result-title"
      className={cn('space-y-4', className)}
    >
      <div className="flex items-start gap-3">
        <div
          className={cn(
            'flex size-10 shrink-0 items-center justify-center rounded-full',
            isTruncated
              ? 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300'
              : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300',
          )}
        >
          {isTruncated ? (
            <AlertTriangle aria-hidden="true" className="size-5" />
          ) : (
            <CheckCircle2 aria-hidden="true" className="size-5" />
          )}
        </div>

        <div className="min-w-0">
          <h3
            id="audit-export-result-title"
            className="font-semibold text-foreground"
          >
            {isTruncated
              ? 'Export completed with a record limit'
              : 'Export completed'}
          </h3>

          <p className="mt-1 text-sm text-muted-foreground">
            {isTruncated
              ? 'The export was limited. Some matching audit events were not included.'
              : 'The backend returned the audit events for this export request.'}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <ResultMetric
          label="Exported records"
          value={result.exported}
          description="Records returned in this export"
          icon={<FileSpreadsheet aria-hidden="true" className="size-5" />}
        />

        <ResultMetric
          label="Total matching records"
          value={result.total}
          description="Total matching audit events reported"
          icon={<ListChecks aria-hidden="true" className="size-5" />}
        />
      </div>

      {isTruncated && (
        <div
          role="status"
          className="rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-200"
        >
          <p className="font-medium">Export was truncated</p>
          <p className="mt-1">
            {Math.max(result.total - result.exported, 0).toLocaleString(
              'en-KE',
            )}{' '}
            matching records were not included in the returned result.
            Consider narrowing the export criteria.
          </p>
        </div>
      )}
    </section>
  );
}
