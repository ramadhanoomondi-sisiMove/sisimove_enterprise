export interface AdminAccountingCashFlowLine {
  readonly label: string;

  readonly amount: number;
}

export interface AdminAccountingCashFlow {
  readonly from: string;

  readonly to: string;

  readonly operatingActivities: readonly AdminAccountingCashFlowLine[];

  readonly investingActivities: readonly AdminAccountingCashFlowLine[];

  readonly financingActivities: readonly AdminAccountingCashFlowLine[];

  readonly netChangeInCash: number;

  readonly openingCash: number;

  readonly closingCash: number;
}