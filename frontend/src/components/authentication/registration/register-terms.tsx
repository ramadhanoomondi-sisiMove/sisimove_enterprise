
// -----------------------------------------------------------------------------
// sisiMove — Registration Legal Consent
// -----------------------------------------------------------------------------
//
// Presentation component for registration legal document acceptance.
//
// Responsibilities:
//
// - render separate Terms and Conditions and Privacy Policy checkboxes;
// - expose each checked state through its standard input event;
// - display independent validation errors;
// - provide accessible associations between checkboxes and labels;
// - provide centralized links to the applicable legal documents.
//
// This component does NOT:
//
// - validate registration;
// - submit the form;
// - call the registration API;
// - determine legal document versions;
// - create legal consent records;
// - contain registration business rules.
//
// The registration schema remains the source of truth for:
//
//     termsAccepted === true
//     privacyPolicyAccepted === true
//
// -----------------------------------------------------------------------------

'use client';

// -----------------------------------------------------------------------------
// Next.js
// -----------------------------------------------------------------------------

import Link from 'next/link';

// -----------------------------------------------------------------------------
// Foundation — Routing
// -----------------------------------------------------------------------------

import { LEGAL_CONSENT_ROUTES } from '@/foundation/routing/legal-consent-routes';

// =============================================================================
// Props
// =============================================================================

export interface RegisterTermsProps {
  /**
   * Current Terms and Conditions acceptance value.
   */
  readonly termsChecked: boolean;

  /**
   * Current Privacy Policy acceptance value.
   */
  readonly privacyPolicyChecked: boolean;

  /**
   * Called when the Terms and Conditions checkbox changes.
   */
  readonly onTermsChange: (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => void;

  /**
   * Called when the Privacy Policy checkbox changes.
   */
  readonly onPrivacyPolicyChange: (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => void;

  /**
   * Validation error associated with Terms and Conditions.
   */
  readonly termsError?: string;

  /**
   * Validation error associated with Privacy Policy.
   */
  readonly privacyPolicyError?: string;

  /**
   * Disables both consent controls while registration is being submitted.
   */
  readonly disabled?: boolean;
}

// =============================================================================
// Component
// =============================================================================

export function RegisterTerms({
  termsChecked,
  privacyPolicyChecked,
  onTermsChange,
  onPrivacyPolicyChange,
  termsError,
  privacyPolicyError,
  disabled = false,
}: RegisterTermsProps) {
  return (
    <section
      aria-labelledby="register-legal-consent-heading"
      className="space-y-4"
    >
      {/* ------------------------------------------------------------------ */}
      {/* Section Heading                                                     */}
      {/* ------------------------------------------------------------------ */}

      <div className="space-y-1">
        <h3
          id="register-legal-consent-heading"
          className="text-sm font-semibold text-slate-900"
        >
          Legal agreements
        </h3>

        <p className="text-xs leading-5 text-slate-500">
          Please review and accept both documents to create your account.
        </p>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* Terms and Conditions                                                */}
      {/* ------------------------------------------------------------------ */}

      <div className="space-y-2">
        <div className="flex items-start gap-3">
          <input
            id="register-terms"
            name="termsAccepted"
            type="checkbox"
            checked={termsChecked}
            onChange={onTermsChange}
            disabled={disabled}
            aria-invalid={termsError ? true : undefined}
            aria-describedby={
              termsError ? 'register-terms-error' : undefined
            }
            required
            className="mt-1 h-4 w-4 shrink-0 rounded border-slate-300 text-blue-700 focus:ring-2 focus:ring-blue-600 focus:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-60"
          />

          <label
            htmlFor="register-terms"
            className="text-sm leading-6 text-slate-600"
          >
            I have read and agree to the{' '}
            <Link
              href={LEGAL_CONSENT_ROUTES.TERMS_AND_CONDITIONS}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-slate-900 underline underline-offset-2 hover:text-blue-700"
            >
              Terms and Conditions
            </Link>
            .
          </label>
        </div>

        {termsError ? (
          <p
            id="register-terms-error"
            role="alert"
            className="ml-7 text-xs font-medium text-red-600"
          >
            {termsError}
          </p>
        ) : null}
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* Privacy Policy                                                      */}
      {/* ------------------------------------------------------------------ */}

      <div className="space-y-2">
        <div className="flex items-start gap-3">
          <input
            id="register-privacy-policy"
            name="privacyPolicyAccepted"
            type="checkbox"
            checked={privacyPolicyChecked}
            onChange={onPrivacyPolicyChange}
            disabled={disabled}
            aria-invalid={privacyPolicyError ? true : undefined}
            aria-describedby={
              privacyPolicyError
                ? 'register-privacy-policy-error'
                : undefined
            }
            required
            className="mt-1 h-4 w-4 shrink-0 rounded border-slate-300 text-blue-700 focus:ring-2 focus:ring-blue-600 focus:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-60"
          />

          <label
            htmlFor="register-privacy-policy"
            className="text-sm leading-6 text-slate-600"
          >
            I have read and agree to the{' '}
            <Link
              href={LEGAL_CONSENT_ROUTES.PRIVACY_POLICY}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-slate-900 underline underline-offset-2 hover:text-blue-700"
            >
              Privacy Policy
            </Link>
            .
          </label>
        </div>

        {privacyPolicyError ? (
          <p
            id="register-privacy-policy-error"
            role="alert"
            className="ml-7 text-xs font-medium text-red-600"
          >
            {privacyPolicyError}
          </p>
        ) : null}
      </div>
    </section>
  );
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default RegisterTerms;
