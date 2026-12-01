export interface AdminAccountingCreatePeriodInput {
  readonly name: string;

  readonly startsAt: string;

  readonly endsAt: string;
}

export interface AdminAccountingClosePeriodInput {
  readonly reason?: string;
}

export type AdminAccountingPeriodOperation =
  | 'create'
  | 'close';