
'use client';

// -----------------------------------------------------------------------------
// SisiMove — Registration Form
// -----------------------------------------------------------------------------
//
// Registration is the first conversion point in the SisiMove funnel.
//
// Design objectives:
// - Make registration straightforward and welcoming.
// - Collect only information required by the registration contract.
// - Minimize unnecessary interaction.
// - Keep validation owned by the registration feature schema.
// - Keep the backend authoritative.
// - Never duplicate backend registration orchestration.
//
// Registration boundary:
//
// RegisterForm
//      |
//      ├── RegisterFormHeader
//      ├── RegisterFormFields
//      ├── RegisterPasswordFields
//      ├── RegisterTerms
//      ├── RegisterError
//      └── RegisterSubmit
//              |
//              ▼
//       useRegisterUser()
//              |
//              ▼
//       POST /authentications/register
//
// Backend responsibilities:
//
// - Identity creation and activation.
// - Legal consent recording.
// - Financial account provisioning.
// - Verification provisioning.
// - Traveller profile provisioning.
// - Trust profile provisioning.
// - Password hashing.
// - Authentication creation and activation.
//
// Registration does NOT authenticate the user.
// Registration does NOT create a session or issue tokens.
//
// -----------------------------------------------------------------------------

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
// Initial State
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
// Types
// =============================================================================

type RegisterFieldName = keyof RegisterUserFormValues;

type RegisterFieldErrors = Partial<
  Record<RegisterFieldName, string>
>;

// =============================================================================
// Helpers
// =============================================================================

// -----------------------------------------------------------------------------
// Schema Issues → Field Errors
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
// Registration Values → API Request
// -----------------------------------------------------------------------------
//
// Explicitly map the backend-supported registration contract.
//
// Frontend-only fields must never cross this boundary.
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
  // Generic Field Update
  // ===========================================================================

  const updateField = useCallback(
    <K extends RegisterFieldName>(
      field: K,
      value: RegisterUserFormValues[K],
    ) => {
      setValues((current) => ({
        ...current,
        [field]: value,
      }));

      // Remove the field error immediately when the user corrects it.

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
  // Field Handlers
  // ===========================================================================

  const handleTravellerNameChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      updateField('travellerName', event.target.value);
    },
    [updateField],
  );

  const handleCountryCodeChange = useCallback(
    (event: ChangeEvent<HTMLSelectElement>) => {
      updateField('countryCode', event.target.value);
    },
    [updateField],
  );

  const handleEmailChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      updateField('email', event.target.value);
    },
    [updateField],
  );

  const handlePhoneNumberChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      updateField('phoneNumber', event.target.value);
    },
    [updateField],
  );

  const handlePasswordChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      updateField('password', event.target.value);
    },
    [updateField],
  );

  const handleConfirmPasswordChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      updateField('confirmPassword', event.target.value);
    },
    [updateField],
  );

  // ===========================================================================
  // Legal Consent
  // ===========================================================================

  const handleTermsChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      updateField('termsAccepted', event.target.checked);
    },
    [updateField],
  );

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

      // Never submit duplicate registration requests.

      if (isLoading) {
        return;
      }

      // -----------------------------------------------------------------------
      // Validate
      // -----------------------------------------------------------------------

      setFieldErrors({});

      const parsed = registerUserSchema.safeParse(values);

      if (!parsed.success) {
        setFieldErrors(
          toFieldErrors(parsed.error.issues),
        );

        return;
      }

      // -----------------------------------------------------------------------
      // Submit
      // -----------------------------------------------------------------------

      try {
        // Clear the previous request state before starting a new attempt.

        reset();

        // Only backend-supported fields cross the API boundary.

        await register(
          toRegistrationRequest(parsed.data),
        );
      } catch {
        // The registration feature owns normalized API error handling.
      }
    },
    [
      isLoading,
      register,
      reset,
      values,
    ],
  );

  // ===========================================================================
  // Registration Success
  // ===========================================================================

  // The backend response determines registration success and supplies
  // the authoritative traveller handle.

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
      aria-busy={isLoading}
      className={[
        'space-y-6',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {/* ================================================================== */}
      {/* Welcome                                                            */}
      {/* ================================================================== */}

      <RegisterFormHeader />

      {/* ================================================================== */}
      {/* Your Information                                                   */}
      {/* ================================================================== */}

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

      {/* ================================================================== */}
      {/* Secure Your Account                                                */}
      {/* ================================================================== */}

      <RegisterPasswordFields
        password={values.password}
        confirmPassword={values.confirmPassword}
        onPasswordChange={handlePasswordChange}
        onConfirmPasswordChange={handleConfirmPasswordChange}
        passwordError={fieldErrors.password}
        confirmPasswordError={fieldErrors.confirmPassword}
        disabled={isLoading}
      />

      {/* ================================================================== */}
      {/* Legal Consent                                                      */}
      {/* ================================================================== */}

      <RegisterTerms
        termsChecked={values.termsAccepted}
        privacyPolicyChecked={values.privacyPolicyAccepted}
        onTermsChange={handleTermsChange}
        onPrivacyPolicyChange={handlePrivacyPolicyChange}
        termsError={fieldErrors.termsAccepted}
        privacyPolicyError={fieldErrors.privacyPolicyAccepted}
        disabled={isLoading}
      />

      {/* ================================================================== */}
      {/* Registration Error                                                 */}
      {/* ================================================================== */}

      <RegisterError error={error} />

      {/* ================================================================== */}
      {/* Create Account                                                     */}
      {/* ================================================================== */}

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