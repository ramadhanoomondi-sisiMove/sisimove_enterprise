/**
 * Common operation result envelope for UI feedback.
 *
 * The API layer should normalize transport responses into this shape.
 */
export type AdminAccountingOperationStatus =
  | 'idle'
  | 'pending'
  | 'success'
  | 'error';

export interface AdminAccountingOperationResult<TData = void> {
  readonly status: AdminAccountingOperationStatus;

  readonly data?: TData;

  readonly message?: string;

  readonly errorCode?: string;
}

export interface AdminAccountingOperationError {
  readonly message: string;

  readonly code?: string;

  readonly fieldErrors?: Readonly<Record<string, string>>;
}