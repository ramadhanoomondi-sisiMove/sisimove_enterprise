
import {
  JourneyOverview,
} from '@/features/journey/manage/components/overview';

// -----------------------------------------------------------------------------
// Path: src/app/(authenticated)/my-journeys/[publicId]/page.tsx
// -----------------------------------------------------------------------------
//
// sisiMove — Provider Journey Management Overview
//
// Responsibilities:
// - identify the Journey using its public identifier;
// - render the Journey Overview feature;
// - delegate shared branding, breadcrumbs and navigation to the parent layout.
//
// Architecture:
// - Server route component.
// - Rendered inside the persistent Journey Management layout.
// - Reuses the existing JourneyOverview query and presentation composition.
// - Does not duplicate API calls, model definitions or lifecycle logic.
// - Does not render duplicate page-level navigation or shared headings.
// - Does not derive authorization or lifecycle capabilities.
//
// -----------------------------------------------------------------------------

interface ProviderJourneyManagementPageProps {
  readonly params: Promise<{
    readonly publicId: string;
  }>;
}

export default async function ProviderJourneyManagementPage({
  params,
}: ProviderJourneyManagementPageProps) {
  const { publicId } = await params;

  return (
    <JourneyOverview
      journeyPublicId={publicId}
    />
  );
}