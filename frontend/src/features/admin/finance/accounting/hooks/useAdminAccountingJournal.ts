// -----------------------------------------------------------------------------
// sisiMove Admin — Single Accounting Journal Hook
// -----------------------------------------------------------------------------

import { useQuery } from '@tanstack/react-query';

import { adminAccountingJournalsApi } from '../api';
import { adminAccountingJournalKeys } from './useAdminAccountingJournals';

export function useAdminAccountingJournal(
  journalPublicId: string | undefined,
) {
  const publicId = journalPublicId?.trim() ?? '';

  return useQuery({
    queryKey: publicId
      ? adminAccountingJournalKeys.detail(publicId)
      : [
          ...adminAccountingJournalKeys.details(),
          'missing-public-id',
        ],

    queryFn: () =>
      adminAccountingJournalsApi.getByPublicId(publicId),

    enabled: publicId.length > 0,
  });
}