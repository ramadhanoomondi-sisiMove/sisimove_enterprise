// -----------------------------------------------------------------------------
// sisiMove Admin — Device Hooks
// -----------------------------------------------------------------------------

// Device queries
export {
  adminDeviceKeys,
  useAdminDevices,
} from './useAdminDevices';

export {
  useAdminDevice,
} from './useAdminDevice';

export {
  useAdminActiveDevices,
} from './useAdminActiveDevices';

// Device filters
export {
  filterAdminDevices,
  useAdminDeviceFilters,
} from './useAdminDeviceFilters';

// Device operations
export {
  useAdminDeviceOperations,
} from './useAdminDeviceOperations';

export type {
  AdminTrustDeviceVariables,
  AdminRecordDeviceSeenVariables,
  AdminRevokeDeviceVariables,
} from './useAdminDeviceOperations';