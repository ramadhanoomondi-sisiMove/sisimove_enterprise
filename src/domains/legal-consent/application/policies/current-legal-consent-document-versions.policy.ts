// -----------------------------------------------------------------------------
// SisiMove — Legal Consent — Current Document Versions Policy
// -----------------------------------------------------------------------------
//
// Application policy defining the currently active legal document versions.
//
// Responsibilities:
//
// - define the active Terms and Conditions version;
// - define the active Privacy Policy version;
// - provide typed version value objects to application workflows;
// - centralize version changes when legal documents are revised.
//
// Security and architectural rules:
//
// - document versions are backend-controlled;
// - registration callers cannot supply document versions;
// - frontend values must never override this policy;
// - historical acceptance records retain their original versions;
// - changing a document requires an explicit version update here.
//
// Initial document versions:
//
//   Terms and Conditions: 1.0.0
//   Privacy Policy:       1.0.0
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Legal Consent — Domain Value Objects
// -----------------------------------------------------------------------------

import {
  LegalConsentTermsVersion,
  LegalConsentPrivacyPolicyVersion,
} from '../../domain/value-objects';

// =============================================================================
// Policy
// =============================================================================

export const CURRENT_LEGAL_CONSENT_DOCUMENT_VERSIONS = Object.freeze({
  /**
   * Currently active Terms and Conditions version.
   *
   * Increment this version whenever the Terms and Conditions are revised
   * and a new acceptance is required.
   */
  termsVersion: LegalConsentTermsVersion.create('1.0.0'),

  /**
   * Currently active Privacy Policy version.
   *
   * Increment this version whenever the Privacy Policy is revised
   * and a new acceptance is required.
   */
  privacyPolicyVersion: LegalConsentPrivacyPolicyVersion.create('1.0.0'),
} as const);

// =============================================================================
// Type
// =============================================================================

export type CurrentLegalConsentDocumentVersions =
  typeof CURRENT_LEGAL_CONSENT_DOCUMENT_VERSIONS;

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default CURRENT_LEGAL_CONSENT_DOCUMENT_VERSIONS;
