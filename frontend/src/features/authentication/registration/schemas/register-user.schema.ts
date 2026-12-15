
// -----------------------------------------------------------------------------
// sisiMove — Register User Validation Schema
// -----------------------------------------------------------------------------
//
// Validation boundary for the registration form.
//
// Important distinction:
//
// 1. RegisterUserFormValues
//    Mutable UI state. Both legal acceptance fields are boolean because their
//    checkboxes can legitimately be false while the user fills out the form.
//
// 2. RegisterUserValidatedValues
//    Output of the schema. Both legal acceptance fields are guaranteed to be
//    true because registration requires explicit acceptance of BOTH documents.
//
// Phone number:
//
// - Users must enter the phone number in international format.
// - The value MUST begin with `+`.
// - The frontend does NOT silently convert local numbers.
// - Example:
//       +254 700 000 000
//
// Legal Consent:
//
// - Terms and Conditions acceptance is mandatory.
// - Privacy Policy acceptance is mandatory.
// - Each document has its own independent checkbox.
// - The frontend validates acceptance decisions only.
// - Document versions and acceptance timestamps belong to the backend.
//
// The API request is deliberately NOT defined by this schema.
// The registration API model remains the authoritative HTTP contract.
//
// -----------------------------------------------------------------------------

import { z } from 'zod';

// =============================================================================
// Registration Validation Schema
// =============================================================================

export const registerUserSchema = z
  .object({
    // -------------------------------------------------------------------------
    // Traveller Name
    // -------------------------------------------------------------------------

    travellerName: z
      .string()
      .trim()
      .min(2, 'Enter your name.')
      .max(100, 'Your name is too long.'),

    // -------------------------------------------------------------------------
    // Country Code
    // -------------------------------------------------------------------------

    countryCode: z
      .string()
      .trim()
      .length(2, 'Select a valid country.')
      .transform((value) => value.toUpperCase()),

    // -------------------------------------------------------------------------
    // Email
    // -------------------------------------------------------------------------

    email: z
      .string()
      .trim()
      .email('Enter a valid email address.'),

    // -------------------------------------------------------------------------
    // Phone Number
    // -------------------------------------------------------------------------

    phoneNumber: z
      .string()
      .trim()
      .min(1, 'Enter your phone number.')
      .max(20, 'Your phone number is too long.')
      .regex(
        /^\+[1-9][0-9\s()-]{6,18}[0-9]$/,
        'Use international format, starting with +. Example: +254 700 000 000',
      ),

    // -------------------------------------------------------------------------
    // Password
    // -------------------------------------------------------------------------

    password: z
      .string()
      .min(8, 'Password must be at least 8 characters.')
      .max(128, 'Password is too long.'),

    // -------------------------------------------------------------------------
    // Confirm Password
    // -------------------------------------------------------------------------

    confirmPassword: z
      .string()
      .min(1, 'Confirm your password.'),

    // -------------------------------------------------------------------------
    // Terms and Conditions Acceptance
    // -------------------------------------------------------------------------

    termsAccepted: z.literal(true, {
      error: 'You must accept the Terms and Conditions.',
    }),

    // -------------------------------------------------------------------------
    // Privacy Policy Acceptance
    // -------------------------------------------------------------------------

    privacyPolicyAccepted: z.literal(true, {
      error: 'You must accept the Privacy Policy.',
    }),
  })
  .superRefine((values, context) => {
    // -------------------------------------------------------------------------
    // Password Confirmation
    // -------------------------------------------------------------------------

    if (values.password !== values.confirmPassword) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['confirmPassword'],
        message: 'Passwords do not match.',
      });
    }
  });

// =============================================================================
// Mutable Registration Form State
// =============================================================================
//
// Do NOT use z.infer<typeof registerUserSchema> for the form state.
//
// Because both legal acceptance fields use z.literal(true), the inferred
// output type has:
//
//     termsAccepted: true
//     privacyPolicyAccepted: true
//
// That is correct for validated data but incorrect for interactive checkboxes
// whose initial states are false.
//
// =============================================================================

export interface RegisterUserFormValues {
  readonly travellerName: string;
  readonly countryCode: string;
  readonly email: string;
  readonly phoneNumber: string;
  readonly password: string;
  readonly confirmPassword: string;
  readonly termsAccepted: boolean;
  readonly privacyPolicyAccepted: boolean;
}

// =============================================================================
// Validated Schema Output
// =============================================================================
//
// This is the type produced after successful schema validation.
//
// Both legal acceptance properties are guaranteed to be true.
// =============================================================================

export type RegisterUserValidatedValues = z.infer<
  typeof registerUserSchema
>;
