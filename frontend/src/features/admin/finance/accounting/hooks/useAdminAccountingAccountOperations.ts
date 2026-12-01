// -----------------------------------------------------------------------------
// sisiMove Admin — Accounting Account Operations
// -----------------------------------------------------------------------------
// Backend permissions and lifecycle validation remain authoritative.
// No optimistic lifecycle changes are performed.
// -----------------------------------------------------------------------------

import {
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';

import { adminAccountingAccountsApi } from '../api';

import type {
  AdminAccountingCreateAccountInput,
  AdminAccountingUpdateAccountInput,
} from '../models/admin-accounting-account-operations.model';

import { adminAccountingAccountKeys } from './useAdminAccountingAccounts';

export function useAdminAccountingAccountOperations() {
  const queryClient = useQueryClient();

  const invalidateAccountData = async (publicId?: string) => {
    const tasks = [
      queryClient.invalidateQueries({
        queryKey: adminAccountingAccountKeys.all,
      }),
    ];

    if (publicId?.trim()) {
      tasks.push(
        queryClient.invalidateQueries({
          queryKey: adminAccountingAccountKeys.detail(publicId),
        }),
        queryClient.invalidateQueries({
          queryKey: adminAccountingAccountKeys.code(''),
        }),
      );
    }

    await Promise.all(tasks);
  };

  const create = useMutation({
    mutationFn: (input: AdminAccountingCreateAccountInput) =>
      adminAccountingAccountsApi.create(input),

    onSuccess: async (account) =>
      invalidateAccountData(account.publicId),
  });

  const update = useMutation({
    mutationFn: ({
      publicId,
      input,
    }: {
      publicId: string;
      input: AdminAccountingUpdateAccountInput;
    }) =>
      adminAccountingAccountsApi.update(publicId, input),

    onSuccess: async (account) =>
      invalidateAccountData(account.publicId),
  });

  const activate = useMutation({
    mutationFn: (publicId: string) =>
      adminAccountingAccountsApi.activate(publicId),

    onSuccess: async (account) =>
      invalidateAccountData(account.publicId),
  });

  const inactivate = useMutation({
    mutationFn: (publicId: string) =>
      adminAccountingAccountsApi.inactivate(publicId),

    onSuccess: async (account) =>
      invalidateAccountData(account.publicId),
  });

  const close = useMutation({
    mutationFn: (publicId: string) =>
      adminAccountingAccountsApi.close(publicId),

    onSuccess: async (account) =>
      invalidateAccountData(account.publicId),
  });

  return {
    create,
    update,
    activate,
    inactivate,
    close,

    isPending:
      create.isPending ||
      update.isPending ||
      activate.isPending ||
      inactivate.isPending ||
      close.isPending,
  };
}