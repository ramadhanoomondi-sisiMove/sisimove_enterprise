// -----------------------------------------------------------------------------
// sisiMove Admin — Accounting Period Operations
// -----------------------------------------------------------------------------
// No reopen mutation is provided because the reviewed backend API does not
// expose a reopen operation.
// -----------------------------------------------------------------------------

import {
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';

import { adminAccountingPeriodsApi } from '../api';

import type {
  AdminAccountingCreatePeriodInput,
  AdminAccountingClosePeriodInput,
} from '../models/admin-accounting-period-operations.model';

import { adminAccountingPeriodKeys } from './useAdminAccountingPeriods';

export function useAdminAccountingPeriodOperations() {
  const queryClient = useQueryClient();

  const invalidatePeriodData = async (publicId?: string) => {
    const tasks = [
      queryClient.invalidateQueries({
        queryKey: adminAccountingPeriodKeys.all,
      }),
    ];

    if (publicId?.trim()) {
      tasks.push(
        queryClient.invalidateQueries({
          queryKey: adminAccountingPeriodKeys.detail(publicId),
        }),
      );
    }

    await Promise.all(tasks);
  };

  const create = useMutation({
    mutationFn: (input: AdminAccountingCreatePeriodInput) =>
      adminAccountingPeriodsApi.create(input),

    onSuccess: async (period) =>
      invalidatePeriodData(period.publicId),
  });

  const close = useMutation({
    mutationFn: ({
      publicId,
      input,
    }: {
      publicId: string;
      input?: AdminAccountingClosePeriodInput;
    }) =>
      adminAccountingPeriodsApi.close(publicId, input),

    onSuccess: async (period) =>
      invalidatePeriodData(period.publicId),
  });

  return {
    create,
    close,

    isPending:
      create.isPending ||
      close.isPending,
  };
}