
import { Button } from '@/components/ui';

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

export interface MessagingConversationDirectoryHeaderProps {
  readonly totalItems: number;
  readonly onRefresh?: () => void;
  readonly isRefreshing?: boolean;
}

// -----------------------------------------------------------------------------
// Component
// -----------------------------------------------------------------------------

export function MessagingConversationDirectoryHeader({
  totalItems,
  onRefresh,
  isRefreshing = false,
}: MessagingConversationDirectoryHeaderProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 className="text-lg font-semibold text-[var(--foreground)]">
          Conversation directory
        </h2>

        <p className="mt-1 text-sm text-[var(--foreground-secondary)]">
          Browse and manage messaging conversations.
        </p>

        <p className="mt-1 text-xs text-[var(--foreground-muted)]">
          {totalItems.toLocaleString()} matching conversations
        </p>
      </div>

      {onRefresh && (
        <Button
          type="button"
          variant="outline"
          size="sm"
          loading={isRefreshing}
          onClick={onRefresh}
        >
          Refresh
        </Button>
      )}
    </div>
  );
}
