
'use client';

// -----------------------------------------------------------------------------
// sisiMove Admin — Device Control Center
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Display the Device control-center header.
// - Show device security metrics and operational summaries.
// - Delegate Device collection presentation and interactions
//   to DeviceDirectory.
// - Maintain a consistent security control-center layout.
//
// Architecture:
// - DeviceOverview owns overview data presentation.
// - DeviceDirectory owns collection presentation and interactions.
// - Feature hooks own API access and server-state management.
// - Backend permissions and Device lifecycle rules remain authoritative.
//
// Important:
// - GET /devices returns Devices belonging to the authenticated Identity.
// - GET /devices/active returns active Devices for the authenticated Identity.
// - Directory filtering and pagination are currently client-side.
// - Device operations are performed through the feature hooks.
// - Device fingerprints are not exposed in DeviceResponse.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Layout
// -----------------------------------------------------------------------------

import {
  DevicePageContainer,
  DeviceControlCenterHeader,
} from '@/components/admin/security/devices/layout';

// -----------------------------------------------------------------------------
// Overview
// -----------------------------------------------------------------------------

import {
  DeviceOverview,
} from '@/components/admin/security/devices/overview';

// -----------------------------------------------------------------------------
// Directory
// -----------------------------------------------------------------------------

import {
  DeviceDirectory,
} from '@/components/admin/security/devices/directory';

// =============================================================================
// Page
// =============================================================================

export default function AdminDevicesPage() {
  return (
    <DevicePageContainer className="py-6">
      <div className="space-y-6">
        {/* Control Center Header */}
        <DeviceControlCenterHeader
          title="Device Management"
          description="Monitor registered devices, review trust levels and device activity, identify revoked devices, and manage device security across the sisiMove platform."
        />

        {/* Device Overview */}
        <DeviceOverview />

        {/* Device Directory */}
        <DeviceDirectory />
      </div>
    </DevicePageContainer>
  );
}
