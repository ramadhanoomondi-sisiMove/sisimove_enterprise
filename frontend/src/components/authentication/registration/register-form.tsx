
// -----------------------------------------------------------------------------
// sisiMove — Registration Form
// -----------------------------------------------------------------------------
//
// Composition/orchestration component for user registration.
//
// Responsibilities:
// - Own registration form state.
// - Validate form values using the registration schema.
// - Submit only the backend-supported registration fields.
// - Invoke the registration feature hook.
// - Present field errors and submission errors.
// - Transition to the registration-success state after successful registration.
//
// Registration boundary:
//
//     RegisterForm
//         │
//         ├── RegisterFormHeader
//         ├── RegisterFormFields
//         ├── RegisterPasswordFields
//         ├── RegisterTerms
//         │      ├── Terms and Conditions acceptance
//         │      └── Privacy Policy acceptance
//         ├── RegisterError
//         └── RegisterSubmit
//                  │
//                  ▼
//         useRegisterUser()
//                  │
//                  ▼
//         registerUser()
//                  │
//                  ▼
//         POST /authentications/register
//
// Important:
// - confirmPassword is frontend-only and is NEVER sent to the API.
// - travellerHandle is NOT collected from the user. The backend derives it
//   from travellerName and returns it in the registration response.
// - Both legal acceptance decisions are independently required.
// - Legal document versions and acceptance timestamps belong to the backend.
// - Successful registration does NOT authenticate the user.
// - Successful registration does NOT create or persist an AuthSession.
// - Successful registration leads to the sign-in experience.
//
// Validation remains owned by the feature schema. This component only maps
// schema results into presentation-friendly field errors.
//
// -----------------------------------------------------------------------------

'use client';

// -----------------------------------------------------------------------------
// React
// -----------------------------------------------------------------------------

import type { ChangeEvent, FormEvent } from 'react';

import {
  useCallback,
  useState,
} from 'react';

// -----------------------------------------------------------------------------
// Authentication — Registration Feature
// -----------------------------------------------------------------------------

import {
  registerUserSchema,
  useRegisterUser,
  type RegisterUserFormValues,
} from '@/features/authentication/registration';

// -----------------------------------------------------------------------------
// Presentation — Registration Components
// -----------------------------------------------------------------------------

import { RegisterError } from './register-error';

import { RegisterFormFields } from './register-form-fields';

import { RegisterFormHeader } from './register-form-header';

import { RegisterPasswordFields } from './register-password-fields';

import { RegisterSubmit } from './register-submit';

import { RegisterSuccess } from './register-success';

import { RegisterTerms } from './register-terms';

// =============================================================================
// Props
// =============================================================================

export interface RegisterFormProps {
  readonly className?: string;
}

// =============================================================================
// Initial Form State
// =============================================================================

const INITIAL_FORM_VALUES: RegisterUserFormValues = {
  travellerName: '',
  countryCode: 'KE',
  email: '',
  phoneNumber: '',
  password: '',
  confirmPassword: '',
  termsAccepted: false,
  privacyPolicyAccepted: false,
};

// =============================================================================
// Field Errors
// =============================================================================

type RegisterFieldName = keyof RegisterUserFormValues;

type RegisterFieldErrors = Partial<
  Record<RegisterFieldName, string>
>;

// =============================================================================
// Helpers
// =============================================================================

// -----------------------------------------------------------------------------
// Convert Schema Issues to Field Errors
// -----------------------------------------------------------------------------

function toFieldErrors(
  issues: Array<{
    path: PropertyKey[];
    message: string;
  }>,
): RegisterFieldErrors {
  const errors: RegisterFieldErrors = {};

  for (const issue of issues) {
    const field = issue.path[0];

    if (
      typeof field === 'string' &&
      field in INITIAL_FORM_VALUES &&
      errors[field as RegisterFieldName] === undefined
    ) {
      errors[field as RegisterFieldName] = issue.message;
    }
  }

  return errors;
}

// -----------------------------------------------------------------------------
// Convert Validated Values to API Request
// -----------------------------------------------------------------------------
//
// This explicit mapping prevents frontend-only fields such as
// confirmPassword from crossing the feature/API boundary.
//
// Both legal acceptance decisions are forwarded independently.
//
// -----------------------------------------------------------------------------

function toRegistrationRequest(
  values: RegisterUserFormValues,
) {
  return {
    travellerName: values.travellerName,
    countryCode: values.countryCode,
    email: values.email,
    phoneNumber: values.phoneNumber,
    password: values.password,
    termsAccepted: values.termsAccepted,
    privacyPolicyAccepted: values.privacyPolicyAccepted,
  };
}

// =============================================================================
// Component
// =============================================================================

export function RegisterForm({
  className,
}: RegisterFormProps) {
  // ===========================================================================
  // Form State
  // ===========================================================================

  const [values, setValues] =
    useState<RegisterUserFormValues>(INITIAL_FORM_VALUES);

  const [fieldErrors, setFieldErrors] =
    useState<RegisterFieldErrors>({});

  // ===========================================================================
  // Registration Feature
  // ===========================================================================

  const {
    isLoading,
    data,
    error,
    register,
    reset,
  } = useRegisterUser();

  // ===========================================================================
  // Field Updates
  // ===========================================================================

  const updateField = useCallback(
    <K extends keyof RegisterUserFormValues>(
      field: K,
      value: RegisterUserFormValues[K],
    ) => {
      setValues((current) => ({
        ...current,
        [field]: value,
      }));

      setFieldErrors((current) => {
        if (current[field] === undefined) {
          return current;
        }

        const next = { ...current };

        delete next[field];

        return next;
      });
    },
    [],
  );

  // ===========================================================================
  // Registration Field Handlers
  // ===========================================================================

  // ---------------------------------------------------------------------------
  // Traveller Name
  // ---------------------------------------------------------------------------

  const handleTravellerNameChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      updateField('travellerName', event.target.value);
    },
    [updateField],
  );

  // ---------------------------------------------------------------------------
  // Country Code
  // ---------------------------------------------------------------------------

  const handleCountryCodeChange = useCallback(
    (event: ChangeEvent<HTMLSelectElement>) => {
      updateField('countryCode', event.target.value);
    },
    [updateField],
  );

  // ---------------------------------------------------------------------------
  // Email
  // ---------------------------------------------------------------------------

  const handleEmailChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      updateField('email', event.target.value);
    },
    [updateField],
  );

  // ---------------------------------------------------------------------------
  // Phone Number
  // ---------------------------------------------------------------------------

  const handlePhoneNumberChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      updateField('phoneNumber', event.target.value);
    },
    [updateField],
  );

  // ---------------------------------------------------------------------------
  // Password
  // ---------------------------------------------------------------------------

  const handlePasswordChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      updateField('password', event.target.value);
    },
    [updateField],
  );

  // ---------------------------------------------------------------------------
  // Confirm Password
  // ---------------------------------------------------------------------------

  const handleConfirmPasswordChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      updateField('confirmPassword', event.target.value);
    },
    [updateField],
  );

  // ===========================================================================
  // Legal Consent Handlers
  // ===========================================================================

  // ---------------------------------------------------------------------------
  // Terms and Conditions
  // ---------------------------------------------------------------------------

  const handleTermsChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      updateField('termsAccepted', event.target.checked);
    },
    [updateField],
  );

  // ---------------------------------------------------------------------------
  // Privacy Policy
  // ---------------------------------------------------------------------------

  const handlePrivacyPolicyChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      updateField('privacyPolicyAccepted', event.target.checked);
    },
    [updateField],
  );

  // ===========================================================================
  // Submission
  // ===========================================================================

  const handleSubmit = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();

      setFieldErrors({});

      // -----------------------------------------------------------------------
      // Schema Validation
      // -----------------------------------------------------------------------
      //
      // The schema independently requires:
      //
      //     termsAccepted === true
      //     privacyPolicyAccepted === true
      //
      // No registration request is sent if either requirement fails.
      //
      // -----------------------------------------------------------------------

      const parsed = registerUserSchema.safeParse(values);

      if (!parsed.success) {
        setFieldErrors(
          toFieldErrors(parsed.error.issues),
        );

        return;
      }

      try {
        reset();

        // ---------------------------------------------------------------------
        // API Request Mapping
        // ---------------------------------------------------------------------
        //
        // Only backend-supported registration fields are submitted.
        //
        // confirmPassword is deliberately excluded.
        //
        // Both legal acceptance decisions are included.
        //
        // ---------------------------------------------------------------------

        await register(
          toRegistrationRequest(parsed.data),
        );
      } catch {
        // useRegisterUser owns the normalized error state.
        //
        // No additional error state is required here.
      }
    },
    [register, reset, values],
  );

  // ===========================================================================
  // Successful Registration
  // ===========================================================================

  // ---------------------------------------------------------------------------
  // The backend response is authoritative for the derived traveller handle.
  //
  // Registration does not authenticate the user.
  //
  // ---------------------------------------------------------------------------

  if (data?.status === 'REGISTERED') {
    return (
      <div className={className}>
        <RegisterSuccess
          travellerHandle={data.travellerHandle}
        />
      </div>
    );
  }

  // ===========================================================================
  // Registration Form
  // ===========================================================================

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={[
        'space-y-6',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {/* ------------------------------------------------------------------ */}
      {/* Form Header                                                         */}
      {/* ------------------------------------------------------------------ */}

      <RegisterFormHeader />

      {/* ------------------------------------------------------------------ */}
      {/* Personal Information                                                */}
      {/* ------------------------------------------------------------------ */}

      <RegisterFormFields
        travellerName={values.travellerName}
        countryCode={values.countryCode}
        email={values.email}
        phoneNumber={values.phoneNumber}
        onTravellerNameChange={handleTravellerNameChange}
        onCountryCodeChange={handleCountryCodeChange}
        onEmailChange={handleEmailChange}
        onPhoneNumberChange={handlePhoneNumberChange}
        travellerNameError={fieldErrors.travellerName}
        countryCodeError={fieldErrors.countryCode}
        emailError={fieldErrors.email}
        phoneNumberError={fieldErrors.phoneNumber}
        disabled={isLoading}
      />

      {/* ------------------------------------------------------------------ */}
      {/* Password Fields                                                     */}
      {/* ------------------------------------------------------------------ */}

      <RegisterPasswordFields
        password={values.password}
        confirmPassword={values.confirmPassword}
        onPasswordChange={handlePasswordChange}
        onConfirmPasswordChange={handleConfirmPasswordChange}
        passwordError={fieldErrors.password}
        confirmPasswordError={fieldErrors.confirmPassword}
        disabled={isLoading}
      />

      {/* ------------------------------------------------------------------ */}
      {/* Legal Consent                                                       */}
      {/* ------------------------------------------------------------------ */}

      <RegisterTerms
        termsChecked={values.termsAccepted}
        privacyPolicyChecked={values.privacyPolicyAccepted}
        onTermsChange={handleTermsChange}
        onPrivacyPolicyChange={handlePrivacyPolicyChange}
        termsError={fieldErrors.termsAccepted}
        privacyPolicyError={fieldErrors.privacyPolicyAccepted}
        disabled={isLoading}
      />

      {/* ------------------------------------------------------------------ */}
      {/* Submission Error                                                    */}
      {/* ------------------------------------------------------------------ */}

      <RegisterError error={error} />

      {/* ------------------------------------------------------------------ */}
      {/* Submit                                                              */}
      {/* ------------------------------------------------------------------ */}

      <RegisterSubmit
        isLoading={isLoading}
        disabled={isLoading}
      />
    </form>
  );
}

// =============================================================================
// Default Export
// =============================================================================

export default RegisterForm;
