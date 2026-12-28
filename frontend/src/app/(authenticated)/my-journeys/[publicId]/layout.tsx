
import type { ReactNode } from 'react';

import {
  Activity,
  CalendarDays,
  LayoutDashboard,
  MessageCircle,
  Users,
} from 'lucide-react';

import {
  JourneyBreadcrumbs,
  JourneyManagementHeader,
  JourneyManagementContainer,
  JourneyManagementNavigation,
} from '@/features/journey/manage/components/layout';

import {
  AUTHENTICATED_ROUTES,
} from '@/foundation/routing/authenticated-routes';

// -----------------------------------------------------------------------------
// Path: src/app/(authenticated)/my-journeys/[publicId]/layout.tsx
// -----------------------------------------------------------------------------
//
// sisiMove — Provider Journey Management Layout
//
// Responsibilities:
// - provide a persistent Journey Management layout;
// - identify the Journey using its public identifier;
// - render shared breadcrumbs and page heading;
// - provide branded desktop and mobile navigation;
// - highlight the active navigation route automatically;
// - preserve the shared layout across nested Journey Management routes.
//
// Architecture:
// - Server layout component.
// - Shared by all nested Journey Management routes.
// - Delegates active route detection to JourneyManagementNavigation.
// - Reuses existing design-system and layout components.
// - Does not duplicate API calls or lifecycle logic.
// - Does not derive authorization or lifecycle capabilities.
//
// -----------------------------------------------------------------------------

// =============================================================================
// Types
// =============================================================================

export interface JourneyManagementLayoutProps {
  readonly children: ReactNode;
  readonly params: Promise<{
    readonly publicId: string;
  }>;
}

// =============================================================================
// Component
// =============================================================================

export default async function JourneyManagementLayout({
  children,
  params,
}: JourneyManagementLayoutProps) {
  const { publicId } = await params;

  // ---------------------------------------------------------------------------
  // Journey navigation configuration
  // ---------------------------------------------------------------------------

  const navigationItems = [
    {
      id: 'overview',
      label: 'Overview',
      href: AUTHENTICATED_ROUTES.MY_JOURNEY_MANAGEMENT(publicId),
      icon: <LayoutDashboard size={16} />,
    },
    {
      id: 'bookings',
      label: 'Bookings',
      href: AUTHENTICATED_ROUTES.JOURNEY_BOOKINGS(publicId),
      icon: <Users size={16} />,
    },
    {
      id: 'boarding',
      label: 'Boarding',
      href: AUTHENTICATED_ROUTES.JOURNEY_BOARDING(publicId),
      icon: <CalendarDays size={16} />,
    },
    {
      id: 'activity',
      label: 'Activity',
      href: AUTHENTICATED_ROUTES.JOURNEY_ACTIVITY(publicId),
      icon: <Activity size={16} />,
    },
    {
      id: 'messages',
      label: 'Messages',
      href: AUTHENTICATED_ROUTES.JOURNEY_MESSAGES(publicId),
      icon: <MessageCircle size={16} />,
    },
  ] as const;

  // ---------------------------------------------------------------------------
  // Layout
  // ---------------------------------------------------------------------------

  return (
    <JourneyManagementContainer
      size="xl"
      padded
      className="min-h-full"
    >
      <div
        className="
          mx-auto
          w-full
          max-w-6xl
          space-y-6
        "
      >
        {/* ----------------------------------------------------------------- */}
        {/* Breadcrumb navigation                                             */}
        {/* ----------------------------------------------------------------- */}

        <JourneyBreadcrumbs
          items={[
            {
              label: 'My Journeys',
              href: AUTHENTICATED_ROUTES.MY_JOURNEYS,
            },
            {
              label: 'Journey management',
            },
          ]}
        />

        {/* ----------------------------------------------------------------- */}
        {/* Shared Journey Management heading                                 */}
        {/* ----------------------------------------------------------------- */}

        <JourneyManagementHeader
          eyebrow="Journey management"
          title="Manage Journey"
          description={
            `Manage bookings, boarding, activity and passenger communication for Journey ${publicId}.`
          }
        />

        {/* ----------------------------------------------------------------- */}
        {/* Responsive Journey navigation                                     */}
        {/* ----------------------------------------------------------------- */}

        <JourneyManagementNavigation
          items={navigationItems}
          aria-label="Journey management sections"
        />

        {/* ----------------------------------------------------------------- */}
        {/* Nested route content                                              */}
        {/* ----------------------------------------------------------------- */}

        <main
          className="min-w-0"
          aria-label="Journey management content"
        >
          {children}
        </main>
      </div>
    </JourneyManagementContainer>
  );
}
