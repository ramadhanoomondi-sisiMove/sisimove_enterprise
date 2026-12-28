
'use client';

import { useParams } from 'next/navigation';

import {
  JourneyBookingDirectory,
} from '@/features/journey/manage/components/bookings/directory/JourneyBookingDirectory';

export default function JourneyBookingsPage() {
  const params = useParams<{ publicId: string }>();
  const journeyPublicId = params.publicId?.trim() ?? '';

  if (!journeyPublicId) {
    return (
      <section
        className="rounded-[var(--radius-lg)] border border-[var(--border)] p-6"
        role="alert"
      >
        <h1 className="text-lg font-semibold text-[var(--foreground)]">
          Journey unavailable
        </h1>
        <p className="mt-2 text-sm text-[var(--foreground-secondary)]">
          A valid Journey identifier is required to view its bookings.
        </p>
      </section>
    );
  }

  return (
    <JourneyBookingDirectory
      journeyPublicId={journeyPublicId}
    />
  );
}
