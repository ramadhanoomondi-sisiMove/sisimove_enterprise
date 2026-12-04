
// -----------------------------------------------------------------------------
// sisiMove Admin — Device Details Loading
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Provide the loading boundary for Device details.
// - Reuse the shared Device loading presentation.
// - Preserve the Device detail page layout.
//
// -----------------------------------------------------------------------------

import {
  DevicePageContainer,
  DeviceDetailHeader,
} from '@/components/admin/security/devices/layout';

import {
  DeviceLoadingState,
} from '@/components/admin/security/devices/shared';

export default function AdminDeviceDetailsLoading() {
  return (
    <DevicePageContainer className="py-6">
      <div className="space-y-6">
        <DeviceDetailHeader
          title="Device Details"
          description="Loading device information..."
        />

        <DeviceLoadingState />
      </div>
    </DevicePageContainer>
  );
}
