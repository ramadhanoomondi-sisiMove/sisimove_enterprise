// -----------------------------------------------------------------------------
// sisiMove — Asset Hook Exports
// -----------------------------------------------------------------------------
//
// Public export surface for Asset hooks.
//
// Consumers should import Asset hooks through:
//
//     import {
//       useAsset,
//       useOwnerAssetContent,
//       usePublicAsset,
//       usePublicAssets,
//     } from '@/features/assets/hooks';
//
// The hooks represent three distinct responsibilities:
//
//     useAsset()
//         ↓
//     Authenticated Asset management
//
//     useOwnerAssetContent()
//         ↓
//     Authenticated owner Asset content delivery
//
//     usePublicAsset()
//         ↓
//     Public Asset delivery
//
// -----------------------------------------------------------------------------

// =============================================================================
// Authenticated Asset Management
// =============================================================================
//
// Manages Assets belonging to the currently authenticated Identity.
//
// Includes:
//
//     - loadAssets()
//     - getContent()
//     - upload()
//     - archive()
//     - remove()
//     - changeVisibility()
//     - clearError()
//
// -----------------------------------------------------------------------------

export {
  useAsset,
} from './use-asset';

export type {
  UseAssetState,
  UseAssetActions,
  UseAssetResult,
  AssetUploadCategory,
  AssetUploadType,
  AssetVisibility,
} from './use-asset';

// =============================================================================
// Authenticated Owner Asset Content
// =============================================================================
//
// Retrieves and manages the browser URL lifecycle for content belonging to
// the currently authenticated Identity.
//
// Includes:
//
//     - url
//     - isLoading
//     - error
//     - reload()
//     - clearError()
//
// Ownership authorization is enforced by the backend.
//
// -----------------------------------------------------------------------------

export {
  useOwnerAssetContent,
} from './use-owner-asset-content';

export type {
  UseOwnerAssetContentState,
  UseOwnerAssetContentActions,
  UseOwnerAssetContentResult,
} from './use-owner-asset-content';

// =============================================================================
// Public Asset
// =============================================================================
//
// Provides access to the public Asset delivery boundary.
//
// Public Asset delivery is intentionally separate from authenticated Asset
// management and owner-only content retrieval.
//
// -----------------------------------------------------------------------------

export {
  usePublicAsset,
} from './use-public-asset';

export type {
  UsePublicAssetResult,
} from './use-public-asset';

// =============================================================================
// Public Assets Collection
// =============================================================================

export {
  usePublicAssets,
} from './use-public-assets';

export type {
  PublicAssetReferenceInput,
  UsePublicAssetsResult,
} from './use-public-assets';
