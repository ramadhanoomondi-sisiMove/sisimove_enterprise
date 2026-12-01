// -----------------------------------------------------------------------------
// sisiMove Admin — Accounting Journal Operations
// -----------------------------------------------------------------------------
// The backend remains authoritative for journal balancing, posting,
// period eligibility, reversal accounting and source idempotency.
// -----------------------------------------------------------------------------

import {
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';

import { adminAccountingJournalsApi } from '../api';

import type {
  AdminAccountingCreateJournalInput,
  AdminAccountingAddJournalEntryInput,
  AdminAccountingAddJournalLineInput,
  AdminAccountingReverseJournalInput,
} from '../models/admin-accounting-journal-operations.model';

import { adminAccountingJournalKeys } from './useAdminAccountingJournals';

export function useAdminAccountingJournalOperations() {
  const queryClient = useQueryClient();

  const invalidateJournalData = async (publicId?: string) => {
    const tasks = [
      queryClient.invalidateQueries({
        queryKey: adminAccountingJournalKeys.all,
      }),
    ];

    if (publicId?.trim()) {
      tasks.push(
        queryClient.invalidateQueries({
          queryKey: adminAccountingJournalKeys.detail(publicId),
        }),
      );
    }

    await Promise.all(tasks);
  };

  const create = useMutation({
    mutationFn: (input: AdminAccountingCreateJournalInput) =>
      adminAccountingJournalsApi.create(input),

    onSuccess: async (journal) =>
      invalidateJournalData(journal.publicId),
  });

  const addEntry = useMutation({
    mutationFn: ({
      journalPublicId,
      input,
    }: {
      journalPublicId: string;
      input: AdminAccountingAddJournalEntryInput;
    }) =>
      adminAccountingJournalsApi.addEntry(
        journalPublicId,
        input,
      ),

    onSuccess: async (journal) =>
      invalidateJournalData(journal.publicId),
  });

  const addLine = useMutation({
    mutationFn: ({
      journalPublicId,
      entryId,
      input,
    }: {
      journalPublicId: string;
      entryId: string;
      input: AdminAccountingAddJournalLineInput;
    }) =>
      adminAccountingJournalsApi.addLine(
        journalPublicId,
        entryId,
        input,
      ),

    onSuccess: async (journal) =>
      invalidateJournalData(journal.publicId),
  });

  const post = useMutation({
    mutationFn: (journalPublicId: string) =>
      adminAccountingJournalsApi.post(journalPublicId),

    onSuccess: async (journal) =>
      invalidateJournalData(journal.publicId),
  });

  const reverse = useMutation({
    mutationFn: ({
      journalPublicId,
      input,
    }: {
      journalPublicId: string;
      input: AdminAccountingReverseJournalInput;
    }) =>
      adminAccountingJournalsApi.reverse(
        journalPublicId,
        input,
      ),

    onSuccess: async (journal) =>
      invalidateJournalData(journal.publicId),
  });

  return {
    create,
    addEntry,
    addLine,
    post,
    reverse,

    isPending:
      create.isPending ||
      addEntry.isPending ||
      addLine.isPending ||
      post.isPending ||
      reverse.isPending,
  };
}