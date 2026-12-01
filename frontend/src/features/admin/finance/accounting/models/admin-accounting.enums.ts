/** Shared primitives for the Admin Accounting feature. */
export const ADMIN_ACCOUNTING_CURRENCY = 'KES' as const;
export type AdminAccountingCurrency = typeof ADMIN_ACCOUNTING_CURRENCY;

export type AdminAccountingSortDirection = 'asc' | 'desc';

export type AdminAccountingDateRange = Readonly<{
  from?: string;
  to?: string;
}>;

export interface AdminAccountingPaginationQuery {
  readonly page?: number;
  readonly pageSize?: number;
}

export interface AdminAccountingPageMetadata {
  readonly page: number;
  readonly pageSize: number;
  readonly totalItems: number;
  readonly totalPages: number;
  readonly hasPreviousPage: boolean;
  readonly hasNextPage: boolean;
}

export interface AdminAccountingSortQuery<TField extends string> {
  readonly sortBy?: TField;
  readonly sortDirection?: AdminAccountingSortDirection;
}