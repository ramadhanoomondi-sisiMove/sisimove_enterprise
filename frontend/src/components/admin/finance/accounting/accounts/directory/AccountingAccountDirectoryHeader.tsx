import { Button } from '@/components/ui';

export interface AccountingAccountDirectoryHeaderProps {
  readonly totalAccounts?: number;
  readonly onCreateAccount?: () => void;
}

export function AccountingAccountDirectoryHeader({
  totalAccounts,
  onCreateAccount,
}: AccountingAccountDirectoryHeaderProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <h2 className="text-lg font-semibold text-[var(--foreground)]">
          Chart of Accounts
        </h2>
        <p className="mt-1 text-sm text-[var(--foreground-secondary)]">
          Manage account classifications and account records.
          {totalAccounts !== undefined && (
            <span className="ml-1">
              {totalAccounts} {totalAccounts === 1 ? 'account' : 'accounts'}
            </span>
          )}
        </p>
      </div>

      {onCreateAccount && (
        <Button
          variant="primary"
          size="md"
          onClick={onCreateAccount}
        >
          Create account
        </Button>
      )}
    </div>
  );
}