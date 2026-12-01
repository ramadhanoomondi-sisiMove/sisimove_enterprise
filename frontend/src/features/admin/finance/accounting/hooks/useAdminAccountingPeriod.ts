// -----------------------------------------------------------------------------
// sisiMove Admin — Single Accounting Period Hook
// -----------------------------------------------------------------------------

import { useQuery } from '@tanstack/react-query';

import { adminAccountingPeriodsApi } from '../api';
import { adminAccountingPeriodKeys } from './useAdminAccountingPeriods';

export function useAdminAccountingPeriod(
  periodPublicId: string | undefined,
) {
  const publicId = periodPublicId?.trim() ?? '';

  return useQuery({
    queryKey: publicId
      ? adminAccountingPeriodKeys.detail(publicId)
      : [
          ...adminAccountingPeriodKeys.details(),
          'missing-public-id',
        ],

    queryFn: () =>
      adminAccountingPeriodsApi.getByPublicId(publicId),

    enabled: publicId.length > 0,
  });
}