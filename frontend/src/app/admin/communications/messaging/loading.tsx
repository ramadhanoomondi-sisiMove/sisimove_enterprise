
import {
  MessagingLoadingState,
} from '@/components/admin/communications/messaging/shared';

export default function AdminMessagingLoading() {
  return (
    <div className="space-y-6">
      {/* Page Header */}

      <div className="space-y-3">
        <div className="h-7 w-64 animate-pulse rounded-md bg-[var(--background-subtle)]" />

        <div className="h-4 w-full max-w-2xl animate-pulse rounded bg-[var(--background-subtle)]" />

        <div className="h-4 w-3/4 max-w-xl animate-pulse rounded bg-[var(--background-subtle)]" />
      </div>

      {/* Overview */}

      <section className="space-y-4">
        <div className="h-6 w-48 animate-pulse rounded bg-[var(--background-subtle)]" />

        <MessagingLoadingState
          variant="skeleton"
          label="Loading messaging overview"
          rows={4}
        />
      </section>

      {/* Conversation Directory */}

      <section className="space-y-4">
        <div className="h-6 w-56 animate-pulse rounded bg-[var(--background-subtle)]" />

        <MessagingLoadingState
          variant="skeleton"
          label="Loading conversations"
          rows={5}
        />
      </section>
    </div>
  );
}
