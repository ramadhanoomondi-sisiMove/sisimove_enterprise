
import { JourneyActivity } from '@/features/journey/manage/components/activity/JourneyActivity';

interface JourneyActivityPageProps {
  readonly params: Promise<{
    publicId: string;
  }>;
}

export default async function JourneyActivityPage({
  params,
}: JourneyActivityPageProps) {
  const { publicId } = await params;

  return (
    <main className="page-container py-6 sm:py-8">
      <div className="mx-auto w-full max-w-5xl space-y-6">
        <header className="space-y-2">
          <div className="flex items-center gap-2 text-sm text-[var(--muted-foreground)]">
            <span>Journey Management</span>
            <span aria-hidden="true">/</span>
            <span>Activity</span>
          </div>

          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">
              Journey Activity
            </h1>

            <p className="mt-1 text-sm text-[var(--muted-foreground)]">
              Review journey lifecycle updates, bookings, boarding events and
              conversations in one timeline.
            </p>
          </div>
        </header>

        <JourneyActivity journeyPublicId={publicId} />
      </div>
    </main>
  );
}
