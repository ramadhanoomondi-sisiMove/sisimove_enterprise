interface Props {
  readonly description?: string;
  readonly hasDescription: boolean;
}

export function AccountingJournalEntryDescription({
  description,
  hasDescription,
}: Props) {
  return (
    <div>
      <p className="text-xs text-[var(--foreground-secondary)]">
        Description
      </p>

      <p className="mt-1 whitespace-pre-wrap text-sm text-[var(--foreground)]">
        {hasDescription && description
          ? description
          : 'No description provided'}
      </p>
    </div>
  );
}