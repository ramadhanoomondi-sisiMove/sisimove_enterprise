import type {
  AdminAccountingPageMetadata,
} from './admin-accounting.enums';

import type {
  AdminAccountingAccount,
} from './admin-accounting-account.model';

export interface AdminAccountingAccountPage {
  readonly items: readonly AdminAccountingAccount[];

  readonly pagination: AdminAccountingPageMetadata;
}