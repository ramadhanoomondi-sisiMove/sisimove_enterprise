import type {
  AdminAccountingPageMetadata,
} from './admin-accounting.enums';

import type {
  AdminAccountingPeriod,
} from './admin-accounting-period.model';

export interface AdminAccountingPeriodPage {
  readonly items: readonly AdminAccountingPeriod[];

  readonly pagination: AdminAccountingPageMetadata;
}