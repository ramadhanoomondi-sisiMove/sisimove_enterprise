/**
 * Provisioned platform calendar configuration.
 *
 * No calendar response controller/API was confirmed in the
 * reviewed backend.
 */
export interface AdminAccountingCalendar {
  readonly code: 'PLATFORM';

  readonly name: string;

  readonly timezone: string;

  readonly fiscalYearStartMonth: number;

  readonly frequency: 'MONTHLY';

  readonly status: 'ACTIVE' | 'INACTIVE';
}