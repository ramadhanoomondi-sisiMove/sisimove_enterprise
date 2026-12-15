//src/foundation/routing/legal-consent-routes.ts
// -----------------------------------------------------------------------------
// sisiMove — Legal Consent Routes
// -----------------------------------------------------------------------------
//
// Canonical routes used to access the legal documents governing sisiMove.
//
// These routes provide access to:
// - Terms and Conditions
// - Privacy Policy
//
// They are public routes because users must be able to read the legal documents
// before accepting them during registration.
//
// The registration flow uses these documents as the basis for explicit legal
// consent acceptance.
//
// This file does NOT:
// - render legal documents,
// - record legal consent,
// - determine current document versions,
// - validate consent acceptance,
// - perform navigation,
// - authenticate users,
// - enforce authorization.
//
// Legal document versioning and acceptance persistence belong to the
// Legal Consent domain.
//
// -----------------------------------------------------------------------------

export const LEGAL_CONSENT_ROUTES = {
  TERMS_AND_CONDITIONS: '/terms',
  PRIVACY_POLICY: '/privacy',
} as const;

// -----------------------------------------------------------------------------
// Legal Consent Route Type
// -----------------------------------------------------------------------------

export type LegalConsentRoute =
  (typeof LEGAL_CONSENT_ROUTES)[keyof typeof LEGAL_CONSENT_ROUTES];
