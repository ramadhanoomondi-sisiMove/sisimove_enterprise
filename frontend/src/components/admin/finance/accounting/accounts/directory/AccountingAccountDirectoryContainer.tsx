'use client';

import { useMemo, useState } from 'react';

import { AccountingAccountDirectory } from './AccountingAccountDirectory';
import { AccountingAccountCreateDialog } from '../../operations/accounts/AccountingAccountCreateDialog';

import { useAdminAccountingAccounts } from '@/features/admin/finance/accounting/hooks/useAdminAccountingAccounts';
import { useAdminAccountingAccountFilters } from '@/features/admin/finance/accounting/hooks/useAdminAccountingAccountFilters';

import type {
  AdminAccountingAccountFilters,
} from '@/features/admin/finance/accounting/models/admin-accounting-account-filters.model';

import type {
  AdminAccountingAccountStatus,
  AdminAccountingAccountType,
} from '@/features/admin/finance/accounting/models/admin-accounting-account.enums';

const PAGE_SIZE = 10;

const ACCOUNT_TYPE_OPTIONS: readonly {
  value: AdminAccountingAccountType;
  label: string;
}[] = [
  { value: 'ASSET', label: 'Asset' },
  { value: 'LIABILITY', label: 'Liability' },
  { value: 'EQUITY', label: 'Equity' },
  { value: 'REVENUE', label: 'Revenue' },
  { value: 'EXPENSE', label: 'Expense' },
];

const ACCOUNT_STATUS_OPTIONS: readonly {
  value: AdminAccountingAccountStatus;
  label: string;
}[] = [
  { value: 'ACTIVE', label: 'Active' },
  { value: 'INACTIVE', label: 'Inactive' },
  { value: 'CLOSED', label: 'Closed' },
];

export function AccountingAccountDirectoryContainer() {
  const {
    accounts,
    isLoading,
    isError,
    refetch,
  } = useAdminAccountingAccounts();

  const {
    filters,
    updateFilters,
    resetFilters,
  } = useAdminAccountingAccountFilters();

  const [page, setPage] = useState(1);
  const [createOpen, setCreateOpen] = useState(false);

  function updateDirectoryFilters(
    updates: Partial<AdminAccountingAccountFilters>,
  ) {
    updateFilters(updates);
    setPage(1);
  }

  const filteredAccounts = useMemo(() => {
    const normalizedSearch = filters.search?.trim().toLowerCase() ?? '';

    return accounts.filter((account) => {
      if (normalizedSearch) {
        const matchesSearch =
          account.code.toLowerCase().includes(normalizedSearch) ||
          account.name.toLowerCase().includes(normalizedSearch);

        if (!matchesSearch) return false;
      }

      if (
        filters.types?.length &&
        !filters.types.includes(account.type)
      ) {
        return false;
      }

      if (
        filters.statuses?.length &&
        !filters.statuses.includes(account.status)
      ) {
        return false;
      }

      if (filters.rootAccountsOnly && !account.isRootAccount) {
        return false;
      }

      if (
        filters.postingAccountsOnly &&
        !account.canReceivePostings
      ) {
        return false;
      }

      return true;
    });
  }, [accounts, filters]);

  const totalAccounts = filteredAccounts.length;
  const totalPages = Math.ceil(totalAccounts / PAGE_SIZE);

  const currentPage = totalPages > 0
    ? Math.min(page, totalPages)
    : 1;

  const visibleAccounts = useMemo(() => {
    const startIndex = (currentPage - 1) * PAGE_SIZE;

    return filteredAccounts.slice(
      startIndex,
      startIndex + PAGE_SIZE,
    );
  }, [filteredAccounts, currentPage]);

  const activeFilters = useMemo(() => {
    const result = [];

    if (filters.search?.trim()) {
      result.push({
        key: 'search',
        label: 'Search',
        value: filters.search.trim(),
      });
    }

    if (filters.types?.length) {
      for (const type of filters.types) {
        result.push({
          key: `type:${type}`,
          label: 'Type',
          value: type,
        });
      }
    }

    if (filters.statuses?.length) {
      for (const status of filters.statuses) {
        result.push({
          key: `status:${status}`,
          label: 'Status',
          value: status,
        });
      }
    }

    if (filters.rootAccountsOnly) {
      result.push({
        key: 'rootAccountsOnly',
        label: 'Hierarchy',
        value: 'Root accounts',
      });
    }

    if (filters.postingAccountsOnly) {
      result.push({
        key: 'postingAccountsOnly',
        label: 'Posting',
        value: 'Posting accounts',
      });
    }

    return result;
  }, [filters]);

  function handleRemoveFilter(key: string) {
    if (key === 'search') {
      updateDirectoryFilters({ search: undefined });
      return;
    }

    if (key.startsWith('type:')) {
      const type = key.slice('type:'.length) as AdminAccountingAccountType;

      updateDirectoryFilters({
        types: filters.types?.filter((item) => item !== type),
      });
      return;
    }

    if (key.startsWith('status:')) {
      const status = key.slice('status:'.length) as AdminAccountingAccountStatus;

      updateDirectoryFilters({
        statuses: filters.statuses?.filter((item) => item !== status),
      });
      return;
    }

    if (key === 'rootAccountsOnly') {
      updateDirectoryFilters({ rootAccountsOnly: false });
      return;
    }

    if (key === 'postingAccountsOnly') {
      updateDirectoryFilters({ postingAccountsOnly: false });
    }
  }

  function handleClearFilters() {
    resetFilters();
    setPage(1);
  }

  const selectedType = filters.types?.[0] ?? '';
  const selectedStatus = filters.statuses?.[0] ?? '';

  return (
    <>
      <AccountingAccountDirectory
        accounts={visibleAccounts}
        totalAccounts={totalAccounts}
        search={filters.search ?? ''}
        onSearchChange={(value) =>
          updateDirectoryFilters({ search: value || undefined })
        }
        type={selectedType}
        status={selectedStatus}
        rootAccountsOnly={Boolean(filters.rootAccountsOnly)}
        postingAccountsOnly={Boolean(filters.postingAccountsOnly)}
        typeOptions={ACCOUNT_TYPE_OPTIONS}
        statusOptions={ACCOUNT_STATUS_OPTIONS}
        onTypeChange={(value) =>
          updateDirectoryFilters({
            types: value
              ? [value as AdminAccountingAccountType]
              : undefined,
          })
        }
        onStatusChange={(value) =>
          updateDirectoryFilters({
            statuses: value
              ? [value as AdminAccountingAccountStatus]
              : undefined,
          })
        }
        onRootAccountsOnlyChange={(value) =>
          updateDirectoryFilters({ rootAccountsOnly: value })
        }
        onPostingAccountsOnlyChange={(value) =>
          updateDirectoryFilters({ postingAccountsOnly: value })
        }
        activeFilters={activeFilters}
        onRemoveFilter={handleRemoveFilter}
        onClearFilters={handleClearFilters}
        page={currentPage}
        totalPages={totalPages}
        pageSize={PAGE_SIZE}
        onPageChange={setPage}
        isLoading={isLoading}
        isError={isError}
        onRetry={() => {
          void refetch();
        }}
        onCreateAccount={() => setCreateOpen(true)}
      />

      <AccountingAccountCreateDialog
        open={createOpen}
        onOpenChange={setCreateOpen}
      />
    </>
  );
}