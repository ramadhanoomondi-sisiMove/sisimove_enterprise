// -----------------------------------------------------------------------------
// sisiMove Admin — Financial Settlements
// -----------------------------------------------------------------------------
//
// Public entry point for the Financial Settlements feature.
//
// Responsibilities:
// - Expose the feature's public API.
// - Expose settlement models and contracts.
// - Expose response mappers.
// - Expose reusable query and operation hooks.
//
// Architecture:
//
//   Admin Pages / Components
//             │
//             ▼
//   features/admin/settlements
//             │
//             ├── api
//             ├── hooks
//             ├── mappers
//             └── models
//
// Internal implementation details should remain inside their respective
// feature directories.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Models
// -----------------------------------------------------------------------------

export * from './models';

// -----------------------------------------------------------------------------
// Mappers
// -----------------------------------------------------------------------------

export * from './mappers';

// -----------------------------------------------------------------------------
// API
// -----------------------------------------------------------------------------

export * from './api';

// -----------------------------------------------------------------------------
// Hooks
// -----------------------------------------------------------------------------

export * from './hooks';