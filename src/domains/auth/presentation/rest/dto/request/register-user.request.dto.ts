// -----------------------------------------------------------------------------
// Authentication — Register User Request DTO
// -----------------------------------------------------------------------------
//
// REST request DTO for registering a new sisiMove user account.
//
// User-facing registration contract:
//
//     travellerName
//     countryCode
//     email
//     phoneNumber
//     password
//     termsAccepted
//     privacyPolicyAccepted
//
// Example:
//
//     {
//       "travellerName": "Ramadhan Omondi",
//       "countryCode": "KE",
//       "email": "ramah@example.com",
//       "phoneNumber": "+254706439548",
//       "password": "correct-horse-battery-staple",
//       "termsAccepted": true,
//       "privacyPolicyAccepted": true
//     }
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// NestJS Swagger
// -----------------------------------------------------------------------------

import { ApiProperty } from '@nestjs/swagger';

// -----------------------------------------------------------------------------
// Class Validator
// -----------------------------------------------------------------------------

import {
  IsBoolean,
  IsDefined,
  IsEmail,
  IsNotEmpty,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

// =============================================================================
// Constants
// =============================================================================

const MIN_TRAVELLER_NAME_LENGTH = 1;
const MAX_TRAVELLER_NAME_LENGTH = 120;

const MIN_COUNTRY_CODE_LENGTH = 2;
const MAX_COUNTRY_CODE_LENGTH = 2;

const MIN_EMAIL_LENGTH = 3;
const MAX_EMAIL_LENGTH = 254;

const MIN_PHONE_NUMBER_LENGTH = 1;
const MAX_PHONE_NUMBER_LENGTH = 32;

const MIN_PASSWORD_LENGTH = 1;
const MAX_PASSWORD_LENGTH = 128;

// =============================================================================
// DTO
// =============================================================================

/**
 * REST request for registering a new sisiMove user account.
 *
 * The DTO contains only client-supplied registration information.
 *
 * It deliberately contains no:
 *
 * - public entity IDs;
 * - role information;
 * - verification information;
 * - password hash;
 * - legal document versions;
 * - legal acceptance timestamp;
 * - IP address or user-agent for legal acceptance;
 * - session information;
 * - authentication tokens;
 * - application correlation metadata.
 *
 * Legal Consent owns the applicable document versions, acceptance timestamp
 * and persistence of the user's acceptance.
 */
export class RegisterUserRequestDto {
  // ===========================================================================
  // Traveller Name
  // ===========================================================================

  @ApiProperty({
    example: 'Ramadhan Omondi',
    description: 'Your name.',
    minLength: MIN_TRAVELLER_NAME_LENGTH,
    maxLength: MAX_TRAVELLER_NAME_LENGTH,
  })
  @IsString({
    message: 'travellerName must be a string.',
  })
  @IsNotEmpty({
    message: 'travellerName must not be empty.',
  })
  @MinLength(MIN_TRAVELLER_NAME_LENGTH, {
    message: 'travellerName must not be empty.',
  })
  @MaxLength(MAX_TRAVELLER_NAME_LENGTH, {
    message: `travellerName must not exceed ${MAX_TRAVELLER_NAME_LENGTH} characters.`,
  })
  travellerName!: string;

  // ===========================================================================
  // Country Code
  // ===========================================================================

  @ApiProperty({
    example: 'KE',
    description: 'Your two-letter country code.',
    minLength: MIN_COUNTRY_CODE_LENGTH,
    maxLength: MAX_COUNTRY_CODE_LENGTH,
  })
  @IsString({
    message: 'countryCode must be a string.',
  })
  @IsNotEmpty({
    message: 'countryCode must not be empty.',
  })
  @MinLength(MIN_COUNTRY_CODE_LENGTH, {
    message: `countryCode must be ${MIN_COUNTRY_CODE_LENGTH} characters.`,
  })
  @MaxLength(MAX_COUNTRY_CODE_LENGTH, {
    message: `countryCode must be ${MAX_COUNTRY_CODE_LENGTH} characters.`,
  })
  countryCode!: string;

  // ===========================================================================
  // Email
  // ===========================================================================

  @ApiProperty({
    example: 'ramah@example.com',
    description: 'Your email address.',
    minLength: MIN_EMAIL_LENGTH,
    maxLength: MAX_EMAIL_LENGTH,
  })
  @IsString({
    message: 'email must be a string.',
  })
  @IsNotEmpty({
    message: 'email must not be empty.',
  })
  @IsEmail(
    {},
    {
      message: 'email must be a valid email address.',
    },
  )
  @MinLength(MIN_EMAIL_LENGTH, {
    message: `email must not be shorter than ${MIN_EMAIL_LENGTH} characters.`,
  })
  @MaxLength(MAX_EMAIL_LENGTH, {
    message: `email must not exceed ${MAX_EMAIL_LENGTH} characters.`,
  })
  email!: string;

  // ===========================================================================
  // Phone Number
  // ===========================================================================

  @ApiProperty({
    example: '+254706439548',
    description: 'Your phone number.',
    minLength: MIN_PHONE_NUMBER_LENGTH,
    maxLength: MAX_PHONE_NUMBER_LENGTH,
  })
  @IsString({
    message: 'phoneNumber must be a string.',
  })
  @IsNotEmpty({
    message: 'phoneNumber must not be empty.',
  })
  @MinLength(MIN_PHONE_NUMBER_LENGTH, {
    message: 'phoneNumber must not be empty.',
  })
  @MaxLength(MAX_PHONE_NUMBER_LENGTH, {
    message: `phoneNumber must not exceed ${MAX_PHONE_NUMBER_LENGTH} characters.`,
  })
  phoneNumber!: string;

  // ===========================================================================
  // Password
  // ===========================================================================

  @ApiProperty({
    example: 'correct-horse-battery-staple',
    description: 'Your password.',
    minLength: MIN_PASSWORD_LENGTH,
    maxLength: MAX_PASSWORD_LENGTH,
    writeOnly: true,
  })
  @IsString({
    message: 'password must be a string.',
  })
  @IsNotEmpty({
    message: 'password must not be empty.',
  })
  @MinLength(MIN_PASSWORD_LENGTH, {
    message: 'password must not be empty.',
  })
  @MaxLength(MAX_PASSWORD_LENGTH, {
    message: `password must not exceed ${MAX_PASSWORD_LENGTH} characters.`,
  })
  password!: string;

  // ===========================================================================
  // Terms and Conditions Acceptance
  // ===========================================================================

  /**
   * Indicates that the user explicitly accepted the applicable
   * sisiMove Terms and Conditions.
   *
   * This value must be exactly true for registration to proceed.
   *
   * Legal Consent owns the document version and acceptance record.
   */
  @ApiProperty({
    example: true,
    description:
      'Explicit acceptance of the sisiMove Terms and Conditions. Required for registration.',
    required: true,
    type: Boolean,
  })
  @IsDefined({
    message: 'termsAccepted must be provided.',
  })
  @IsBoolean({
    message: 'termsAccepted must be a boolean.',
  })
  termsAccepted!: boolean;

  // ===========================================================================
  // Privacy Policy Acceptance
  // ===========================================================================

  /**
   * Indicates that the user explicitly accepted the applicable
   * sisiMove Privacy Policy.
   *
   * This value must be exactly true for registration to proceed.
   *
   * Legal Consent owns the document version and acceptance record.
   */
  @ApiProperty({
    example: true,
    description:
      'Explicit acceptance of the sisiMove Privacy Policy. Required for registration.',
    required: true,
    type: Boolean,
  })
  @IsDefined({
    message: 'privacyPolicyAccepted must be provided.',
  })
  @IsBoolean({
    message: 'privacyPolicyAccepted must be a boolean.',
  })
  privacyPolicyAccepted!: boolean;
}

// =============================================================================
// Exported Constants
// =============================================================================

export {
  MIN_TRAVELLER_NAME_LENGTH as REGISTER_USER_TRAVELLER_NAME_MIN_LENGTH,
  MAX_TRAVELLER_NAME_LENGTH as REGISTER_USER_TRAVELLER_NAME_MAX_LENGTH,
  MIN_COUNTRY_CODE_LENGTH as REGISTER_USER_COUNTRY_CODE_MIN_LENGTH,
  MAX_COUNTRY_CODE_LENGTH as REGISTER_USER_COUNTRY_CODE_MAX_LENGTH,
  MIN_EMAIL_LENGTH as REGISTER_USER_EMAIL_MIN_LENGTH,
  MAX_EMAIL_LENGTH as REGISTER_USER_EMAIL_MAX_LENGTH,
  MIN_PHONE_NUMBER_LENGTH as REGISTER_USER_PHONE_NUMBER_MIN_LENGTH,
  MAX_PHONE_NUMBER_LENGTH as REGISTER_USER_PHONE_NUMBER_MAX_LENGTH,
  MIN_PASSWORD_LENGTH as REGISTER_USER_PASSWORD_MIN_LENGTH,
  MAX_PASSWORD_LENGTH as REGISTER_USER_PASSWORD_MAX_LENGTH,
};

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default RegisterUserRequestDto;
