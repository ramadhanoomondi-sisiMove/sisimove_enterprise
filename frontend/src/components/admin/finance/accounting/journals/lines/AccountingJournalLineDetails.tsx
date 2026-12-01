import { Badge } from '@/components/ui';

import { AccountingPublicId } from '../../shared';

import type {
  AdminAccountingJournalLine,
} from '@/features/admin/finance/accounting/models/admin-accounting-journal-line.model';

import { AccountingJournalLineAmount } from './AccountingJournalLineAmount';
import { AccountingJournalLineAccountReference } from './AccountingJournalLineAccountReference';

interface Props {
  readonly line: AdminAccountingJournalLine;
}

export function AccountingJournalLineDetails({ line }: Props) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <div>
        <p className="text-xs text-[var(--foreground-secondary)]">
          Line public ID
        </p>

        <div className="mt-1">
          <AccountingPublicId publicId={line.publicId} />
        </div>
      </div>

      <div>
        <p className="text-xs text-[var(--foreground-secondary)]">
          Entry type
        </p>

        <div className="mt-1">
          <Badge
            variant={line.isDebit ? 'brand' : 'success'}
          >
            {line.type}
          </Badge>
        </div>
      </div>

      <AccountingJournalLineAccountReference line={line} />

      <AccountingJournalLineAmount line={line} />

      <div>
        <p className="text-xs text-[var(--foreground-secondary)]">
          Amount classification
        </p>

        <div className="mt-1 flex flex-wrap gap-2">
          {line.isZero && (
            <Badge variant="warning">Zero</Badge>
          )}

          {line.isPositive && (
            <Badge variant="success">Positive</Badge>
          )}

          {!line.isZero && !line.isPositive && (
            <Badge variant="default">Not positive</Badge>
          )}
        </div>
      </div>

      {line.hasDescription && line.description && (
        <div className="sm:col-span-2 lg:col-span-3">
          <p className="text-xs text-[var(--foreground-secondary)]">
            Description
          </p>

          <p className="mt-1 whitespace-pre-wrap text-sm text-[var(--foreground)]">
            {line.description}
          </p>
        </div>
      )}
    </div>
  );
}