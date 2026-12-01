export type AdminAccountingJournalStatus =
  | 'DRAFT'
  | 'POSTED'
  | 'REVERSED';

export type AdminAccountingJournalLineType =
  | 'DEBIT'
  | 'CREDIT';

export type AdminAccountingJournalSortField =
  | 'status'
  | 'currency'
  | 'postedAt'
  | 'createdAt'
  | 'updatedAt';