
// -----------------------------------------------------------------------------
// Path: src/app/(authenticated)/my-journeys/[publicId]/messages/loading.tsx
// -----------------------------------------------------------------------------
//
// sisiMove — Provider Journey Messages Loading State
//
// -----------------------------------------------------------------------------

import {
  Card,
} from '@/components/ui';

import {
  Skeleton,
} from '@/components/ui/skeleton';

export default function ProviderJourneyMessagesLoading() {
  return (
    <main className="page-container py-6 sm:py-8">
      <div className="mx-auto w-full max-w-7xl space-y-6">

        {/* Page heading */}
        <header className="space-y-2">
          <Skeleton className="h-7 w-48" />
          <Skeleton className="h-4 w-72 max-w-full" />
        </header>

        {/* Messaging workspace */}
        <div className="grid gap-5 lg:grid-cols-[340px_minmax(0,1fr)]">

          {/* Conversation directory */}
          <Card padding="md" className="space-y-5">
            <div className="space-y-2">
              <Skeleton className="h-5 w-40" />
              <Skeleton className="h-4 w-52" />
            </div>

            {Array.from({ length: 5 }).map((_, index) => (
              <div
                key={index}
                className="flex items-center gap-3"
              >
                <Skeleton className="size-11 rounded-full" />

                <div className="min-w-0 flex-1 space-y-2">
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-3 w-1/2" />
                </div>
              </div>
            ))}
          </Card>

          {/* Conversation and thread */}
          <Card
            padding="md"
            className="flex min-h-[560px] flex-col"
          >
            <div className="flex items-center gap-3 border-b border-[var(--border)] pb-4">
              <Skeleton className="size-11 rounded-full" />

              <div className="flex-1 space-y-2">
                <Skeleton className="h-5 w-40" />
                <Skeleton className="h-3 w-28" />
              </div>
            </div>

            <div className="flex-1 space-y-6 py-6">
              <div className="flex justify-start">
                <Skeleton className="h-16 w-2/3 rounded-2xl" />
              </div>

              <div className="flex justify-end">
                <Skeleton className="h-16 w-1/2 rounded-2xl" />
              </div>

              <div className="flex justify-start">
                <Skeleton className="h-20 w-3/5 rounded-2xl" />
              </div>
            </div>

            <div className="flex items-center gap-3 border-t border-[var(--border)] pt-4">
              <Skeleton className="h-11 flex-1 rounded-lg" />
              <Skeleton className="size-11 rounded-lg" />
            </div>
          </Card>

        </div>
      </div>
    </main>
  );
}
