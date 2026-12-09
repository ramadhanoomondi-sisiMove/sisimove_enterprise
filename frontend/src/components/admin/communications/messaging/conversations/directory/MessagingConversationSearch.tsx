
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Messaging Conversation Search
// -----------------------------------------------------------------------------

export interface MessagingConversationSearchProps {
  readonly value: string;
  readonly onChange: (value: string) => void;
  readonly disabled?: boolean;
}

export function MessagingConversationSearch({
  value,
  onChange,
  disabled = false,
}: MessagingConversationSearchProps) {
  return (
    <div className="w-full">
      <label
        htmlFor="messaging-conversation-directory-search"
        className="mb-1.5 block text-sm font-medium text-[var(--foreground-secondary)]"
      >
        Search conversations
      </label>

      <div className="relative">
        <input
          id="messaging-conversation-directory-search"
          type="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Conversation ID, journey ID, or booking ID"
          maxLength={200}
          disabled={disabled}
          className="min-h-10 w-full rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--foreground)] outline-none placeholder:text-[var(--foreground-muted)] focus:border-[var(--brand)] focus:ring-2 focus:ring-[var(--brand)]/15 disabled:cursor-not-allowed disabled:opacity-60"
        />
      </div>
    </div>
  );
}
