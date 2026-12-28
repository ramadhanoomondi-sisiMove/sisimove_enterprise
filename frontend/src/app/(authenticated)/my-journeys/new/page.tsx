
'use client';

// -----------------------------------------------------------------------------
// Path: src/app/(authenticated)/my-journeys/new/page.tsx
// -----------------------------------------------------------------------------
//
// sisiMove — New Journey Page
//
// Responsibilities:
// - provide the authenticated entry point for Journey creation;
// - render the canonical JourneyCreateForm;
// - transfer the user to the existing Journey Editor after creation;
// - provide a cancellation route back to My Journeys.
//
// Architecture:
// - Client route component.
// - JourneyCreateForm owns Journey creation and progressive persistence.
// - Backend generates the Journey public identifier.
// - Existing Journey Editor owns subsequent Journey modifications.
// - Uses canonical authenticated route builders.
// - Does not create or manage Journey aggregates directly.
//
// Lifecycle:
// 1. User starts Journey creation.
// 2. JourneyCreateForm creates the Journey aggregate.
// 3. Backend returns the generated Journey public identifier.
// 4. User is redirected to the existing Journey Editor.
// 5. Journey remains in DRAFT until explicitly published.
//
// -----------------------------------------------------------------------------

import { useCallback } from 'react';

import { useRouter } from 'next/navigation';

import { JourneyCreateForm } from '@/components/journey/create';

import { AUTHENTICATED_ROUTES } from '@/foundation/routing';

// =============================================================================
// Component
// =============================================================================

export default function NewMyJourneyPage() {
  const router = useRouter();

  // ---------------------------------------------------------------------------
  // Creation completed
  // ---------------------------------------------------------------------------

  const handleCreated = useCallback(
    (journeyPublicId: string) => {
      const publicId = journeyPublicId.trim();

      if (!publicId) {
        console.error(
          'Journey creation completed without a valid Journey public ID.',
        );

        return;
      }

      router.replace(
        AUTHENTICATED_ROUTES.JOURNEY_CREATE(publicId),
      );
    },
    [router],
  );

  // ---------------------------------------------------------------------------
  // Creation cancelled
  // ---------------------------------------------------------------------------

  const handleCancel = useCallback(() => {
    router.replace(
      AUTHENTICATED_ROUTES.MY_JOURNEYS,
    );
  }, [router]);

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <JourneyCreateForm
      onCreated={handleCreated}
      onCancel={handleCancel}
    />
  );
}
