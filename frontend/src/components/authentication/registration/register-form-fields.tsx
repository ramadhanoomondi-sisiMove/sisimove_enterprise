
'use client';

// -----------------------------------------------------------------------------
// SisiMove — Registration Form Fields
// -----------------------------------------------------------------------------
//
// Presentation component for primary registration information.
//
// Fields:
// - Traveller name
// - Country
// - Email
// - Phone number
//
// Responsibilities:
// - Present registration fields.
// - Display country calling code.
// - Collect the subscriber number separately from the calling code.
// - Present field-level validation errors.
// - Maintain accessible input descriptions.
//
// This component does NOT:
// - Validate registration.
// - Submit registration.
// - Call the API.
// - Normalize phone numbers.
// - Derive traveller handles.
//
// Phone number presentation:
//
//     Country: Kenya
//     Calling code: +254
//     User input: 712345678
//
// Registration transport boundary:
//
//     countryCode = KE
//     phoneNumber = +254712345678
//
// -----------------------------------------------------------------------------

import type { ChangeEvent } from 'react';

// =============================================================================
// Country Configuration
// =============================================================================

interface CountryOption {
  readonly code: string;
  readonly name: string;
  readonly dialCode: string;
  readonly flag: string;
}

const COUNTRIES: readonly CountryOption[] = [
  {
    code: 'KE',
    name: 'Kenya',
    dialCode: '+254',
    flag: '🇰🇪',
  },
  {
    code: 'UG',
    name: 'Uganda',
    dialCode: '+256',
    flag: '🇺🇬',
  },
  {
    code: 'TZ',
    name: 'Tanzania',
    dialCode: '+255',
    flag: '🇹🇿',
  },
  {
    code: 'RW',
    name: 'Rwanda',
    dialCode: '+250',
    flag: '🇷🇼',
  },
];

// =============================================================================
// Props
// =============================================================================

export interface RegisterFormFieldsProps {
  readonly travellerName: string;

  readonly countryCode: string;

  readonly email: string;

  /**
   * Subscriber number only.
   *
   * The country calling code is displayed separately.
   *
   * Example:
   * 712345678
   */
  readonly phoneNumber: string;

  readonly onTravellerNameChange: (
    event: ChangeEvent<HTMLInputElement>,
  ) => void;

  readonly onCountryCodeChange: (
    event: ChangeEvent<HTMLSelectElement>,
  ) => void;

  readonly onEmailChange: (
    event: ChangeEvent<HTMLInputElement>,
  ) => void;

  readonly onPhoneNumberChange: (
    event: ChangeEvent<HTMLInputElement>,
  ) => void;

  readonly travellerNameError?: string;

  readonly countryCodeError?: string;

  readonly emailError?: string;

  readonly phoneNumberError?: string;

  readonly disabled?: boolean;
}

// =============================================================================
// Shared Input Styling
// =============================================================================

const INPUT_BASE_CLASSES = [
  'block w-full rounded-xl border bg-white px-4 py-3',
  'text-sm text-slate-900 placeholder:text-slate-400',
  'outline-none transition',
  'focus:ring-2 focus:ring-blue-600',
];

function getInputClasses(
  disabled: boolean,
  hasError: boolean,
): string {
  return [
    ...INPUT_BASE_CLASSES,
    disabled
      ? 'cursor-not-allowed border-slate-200 bg-slate-50'
      : hasError
        ? 'border-red-300 focus:border-red-500'
        : 'border-slate-300 focus:border-blue-600',
  ].join(' ');
}

// =============================================================================
// Component
// =============================================================================

export function RegisterFormFields({
  travellerName,
  countryCode,
  email,
  phoneNumber,
  onTravellerNameChange,
  onCountryCodeChange,
  onEmailChange,
  onPhoneNumberChange,
  travellerNameError,
  countryCodeError,
  emailError,
  phoneNumberError,
  disabled = false,
}: RegisterFormFieldsProps) {
  // ===========================================================================
  // Selected Country
  // ===========================================================================

  const selectedCountry = COUNTRIES.find(
    (country) => country.code === countryCode,
  );

  const dialCode = selectedCountry?.dialCode ?? '';

  // ===========================================================================
  // Render
  // ===========================================================================

  return (
    <div className="space-y-5">

      {/* ================================================================== */}
      {/* Traveller Name                                                     */}
      {/* ================================================================== */}

      <div className="space-y-2">
        <label
          htmlFor="register-traveller-name"
          className="block text-sm font-medium text-slate-900"
        >
          Full name
        </label>

        <input
          id="register-traveller-name"
          name="travellerName"
          type="text"
          value={travellerName}
          onChange={onTravellerNameChange}
          autoComplete="name"
          autoCapitalize="words"
          enterKeyHint="next"
          disabled={disabled}
          aria-invalid={Boolean(travellerNameError)}
          aria-describedby={
            travellerNameError
              ? 'register-traveller-name-error'
              : undefined
          }
          placeholder="Enter your full name"
          className={getInputClasses(
            disabled,
            Boolean(travellerNameError),
          )}
        />

        {travellerNameError && (
          <p
            id="register-traveller-name-error"
            role="alert"
            className="text-xs font-medium text-red-600"
          >
            {travellerNameError}
          </p>
        )}
      </div>

      {/* ================================================================== */}
      {/* Country                                                            */}
      {/* ================================================================== */}

      <div className="space-y-2">
        <label
          htmlFor="register-country-code"
          className="block text-sm font-medium text-slate-900"
        >
          Country
        </label>

        <select
          id="register-country-code"
          name="countryCode"
          value={countryCode}
          onChange={onCountryCodeChange}
          autoComplete="country"
          disabled={disabled}
          aria-invalid={Boolean(countryCodeError)}
          aria-describedby={
            countryCodeError
              ? 'register-country-code-error'
              : undefined
          }
          className={getInputClasses(
            disabled,
            Boolean(countryCodeError),
          )}
        >
          {COUNTRIES.map((country) => (
            <option
              key={country.code}
              value={country.code}
            >
              {country.flag} {country.name} ({country.dialCode})
            </option>
          ))}
        </select>

        {countryCodeError && (
          <p
            id="register-country-code-error"
            role="alert"
            className="text-xs font-medium text-red-600"
          >
            {countryCodeError}
          </p>
        )}
      </div>

      {/* ================================================================== */}
      {/* Phone Number                                                       */}
      {/* ================================================================== */}

      <div className="space-y-2">
        <label
          htmlFor="register-phone-number"
          className="block text-sm font-medium text-slate-900"
        >
          Phone number
        </label>

        <div
          className={[
            'flex w-full overflow-hidden rounded-xl border bg-white',
            'transition focus-within:ring-2 focus-within:ring-blue-600',
            disabled
              ? 'border-slate-200 bg-slate-50'
              : phoneNumberError
                ? 'border-red-300 focus-within:border-red-500'
                : 'border-slate-300 focus-within:border-blue-600',
          ].join(' ')}
        >
          {/* ------------------------------------------------------------ */}
          {/* Automatic Country Calling Code                                */}
          {/* ------------------------------------------------------------ */}

          <div
            className={[
              'flex shrink-0 items-center gap-2 border-r px-3',
              'border-slate-200 bg-slate-50',
              'text-sm font-semibold text-slate-700',
            ].join(' ')}
            aria-label={
              selectedCountry
                ? `${selectedCountry.name} calling code ${dialCode}`
                : 'Country calling code'
            }
          >
            {selectedCountry && (
              <span aria-hidden="true">
                {selectedCountry.flag}
              </span>
            )}

            <span>
              {dialCode || '+Code'}
            </span>
          </div>

          {/* ------------------------------------------------------------ */}
          {/* Subscriber Number                                             */}
          {/* ------------------------------------------------------------ */}

          <input
            id="register-phone-number"
            name="phoneNumber"
            type="tel"
            value={phoneNumber}
            onChange={onPhoneNumberChange}
            autoComplete="tel-national"
            inputMode="numeric"
            enterKeyHint="next"
            disabled={disabled}
            aria-label="Phone number without country calling code"
            aria-invalid={Boolean(phoneNumberError)}
            aria-describedby={[
              'register-phone-number-help',
              phoneNumberError
                ? 'register-phone-number-error'
                : null,
            ]
              .filter(Boolean)
              .join(' ')}
            placeholder="712 345 678"
            className={[
              'min-w-0 flex-1 border-0 bg-transparent px-3 py-3',
              'text-sm text-slate-900 placeholder:text-slate-400',
              'outline-none focus:ring-0',
              'disabled:cursor-not-allowed',
            ].join(' ')}
          />
        </div>

        <p
          id="register-phone-number-help"
          className="text-xs leading-5 text-slate-500"
        >
          Enter your phone number without the country calling code.
        </p>

        {phoneNumberError && (
          <p
            id="register-phone-number-error"
            role="alert"
            className="text-xs font-medium text-red-600"
          >
            {phoneNumberError}
          </p>
        )}
      </div>

      {/* ================================================================== */}
      {/* Email                                                              */}
      {/* ================================================================== */}

      <div className="space-y-2">
        <label
          htmlFor="register-email"
          className="block text-sm font-medium text-slate-900"
        >
          Email address
        </label>

        <input
          id="register-email"
          name="email"
          type="email"
          value={email}
          onChange={onEmailChange}
          autoComplete="email"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          inputMode="email"
          enterKeyHint="next"
          disabled={disabled}
          aria-invalid={Boolean(emailError)}
          aria-describedby={
            emailError
              ? 'register-email-error'
              : undefined
          }
          placeholder="you@example.com"
          className={getInputClasses(
            disabled,
            Boolean(emailError),
          )}
        />

        {emailError && (
          <p
            id="register-email-error"
            role="alert"
            className="text-xs font-medium text-red-600"
          >
            {emailError}
          </p>
        )}
      </div>

    </div>
  );
}

// =============================================================================
// Default Export
// =============================================================================

export default RegisterFormFields;
