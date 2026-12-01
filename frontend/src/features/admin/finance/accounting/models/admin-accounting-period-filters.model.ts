import type {
  AdminAccountingPeriodStatus,
} from './admin-accounting-period.enums';

export interface AdminAccountingPeriodFilters {
  readonly search?: string;

  readonly statuses?: readonly AdminAccountingPeriodStatus[];

  readonly startsAtOrAfter?: string;

  readonly endsAtOrBefore?: string;
}