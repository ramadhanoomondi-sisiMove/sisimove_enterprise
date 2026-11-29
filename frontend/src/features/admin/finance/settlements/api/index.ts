// -----------------------------------------------------------------------------
// Admin Settlements — API
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// API
// -----------------------------------------------------------------------------

export {
  AdminSettlementsApi,
  adminSettlementsApi,
} from './admin-settlements.api';

// -----------------------------------------------------------------------------
// Request Contracts
// -----------------------------------------------------------------------------

export type {
  AdminSettlementOperationMetadata,
  CreateAdminSettlementRequest,
  ProcessAdminSettlementRequest,
  AllocateAdminSettlementItemRequest,
  CompleteAdminSettlementRequest,
  FailAdminSettlementRequest,
  CancelAdminSettlementRequest,
} from './admin-settlements.api';

// -----------------------------------------------------------------------------
// Endpoints
// -----------------------------------------------------------------------------

export {
  ADMIN_SETTLEMENT_ENDPOINTS,
} from './admin-settlements.endpoints';