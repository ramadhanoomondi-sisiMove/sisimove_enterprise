
// -----------------------------------------------------------------------------
// SisiMove — Foundational Authorization & Platform Owner Seed
// -----------------------------------------------------------------------------
//
// Scope:
// - Four foundational system roles.
// - Canonical system permission catalogue.
// - Explicit role-permission matrix.
// - Initial Platform Owner identity.
// - SUPER_ADMIN IdentityRole bootstrap.
// - Super Admin Authentication credentials.
//
// Important:
// - This is not the general development fixture seed.
// - It does not create fake members, drivers or administrators.
// - MEMBER is assigned by successful member registration.
// - DRIVER is assigned after driver verification and approval.
// - ADMIN is assigned only by SUPER_ADMIN.
// - SUPER_ADMIN is provisioned only through protected bootstrap config.
// - Never accept role assignments from public registration payloads.
//
// -----------------------------------------------------------------------------

// Load the project-root .env before reading protected bootstrap settings.
// Execute the seed command from the SisiMove project root.
import 'dotenv/config';

import {
  PrismaClient,
  Prisma,
  IdentityStatus,
  AuthenticationStatus,
} from '@prisma/client';

import * as bcrypt from 'bcrypt';
import { randomUUID } from 'node:crypto';

const prisma = new PrismaClient();

// =============================================================================
// ENVIRONMENT
// =============================================================================

function requiredEnv(name: string): string {
  const value = process.env[name]?.trim();

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

/**
 * Read a secret without modifying its contents. Passwords may intentionally
 * contain leading or trailing whitespace; reject blank values without trimming
 * the value that will actually be verified during authentication.
 */
function requiredSecretEnv(name: string): string {
  const value = process.env[name];

  if (value === undefined || value.trim().length === 0) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

function parseBoolean(value: string | undefined): boolean {
  return value?.trim().toLowerCase() === 'true';
}

const OWNER_PUBLIC_ID = requiredEnv(
  'INITIAL_PLATFORM_OWNER_IDENTITY_PUBLIC_ID',
);

const OWNER_EMAIL = requiredEnv('SUPER_ADMIN_EMAIL').toLowerCase();

const OWNER_PHONE = requiredEnv('SUPER_ADMIN_PHONE_NUMBER');

const OWNER_PASSWORD = requiredSecretEnv('SUPER_ADMIN_PASSWORD');

const RESET_OWNER_PASSWORD = parseBoolean(
  process.env.SEED_RESET_SUPER_ADMIN_PASSWORD,
);

const BCRYPT_ROUNDS = (() => {
  const value = Number.parseInt(
    process.env.SECURITY_BCRYPT_ROUNDS ?? '12',
    10,
  );

  if (!Number.isInteger(value) || value < 10 || value > 15) {
    throw new Error(
      'SECURITY_BCRYPT_ROUNDS must be an integer between 10 and 15.',
    );
  }

  return value;
})();

if (OWNER_PUBLIC_ID.length < 8) {
  throw new Error(
    'INITIAL_PLATFORM_OWNER_IDENTITY_PUBLIC_ID is invalid.',
  );
}

if (OWNER_PASSWORD.length < 12) {
  throw new Error(
    'SUPER_ADMIN_PASSWORD must contain at least 12 characters.',
  );
}

if (!/^\S+@\S+\.\S+$/.test(OWNER_EMAIL)) {
  throw new Error('SUPER_ADMIN_EMAIL is not a valid email address.');
}

if (!/^\+[1-9]\d{7,14}$/.test(OWNER_PHONE)) {
  throw new Error(
    'SUPER_ADMIN_PHONE_NUMBER must use international E.164 format.',
  );
}

// =============================================================================
// 1. FOUNDATIONAL ROLES
// =============================================================================

const ROLE_DEFINITIONS = [
  {
    code: 'MEMBER',
    name: 'Member',
    description:
      'Standard registered SisiMove member. Receives member permissions after successful registration.',
    displayOrder: 1,
  },
  {
    code: 'DRIVER',
    name: 'Driver',
    description:
      'Member approved to provide journeys after the required driver verification and approval.',
    displayOrder: 2,
  },
  {
    code: 'ADMIN',
    name: 'Administrator',
    description:
      'Platform administrator appointed by the Super Administrator with explicitly assigned permissions.',
    displayOrder: 3,
  },
  {
    code: 'SUPER_ADMIN',
    name: 'Super Administrator',
    description:
      'Highest platform operational authority. Reserved for the designated initial Platform Owner.',
    displayOrder: 4,
  },
] as const;

// =============================================================================
// 2. CANONICAL PERMISSION CATALOGUE
// =============================================================================
//
// Canonical format:
// resource:action
//
// A permission must represent a real application capability.
// Domain services must still enforce ownership, verification, financial
// integrity and other business invariants.
//
// -----------------------------------------------------------------------------

type PermissionDefinition = {
  resource: string;
  action: string;
  description: string;
};

const PERMISSION_DEFINITIONS: PermissionDefinition[] = [
  // ---------------------------------------------------------------------------
  // Identity
  // ---------------------------------------------------------------------------

  { resource: 'identity', action: 'read', description: 'Read identity records.' },
  { resource: 'identity', action: 'lookup', description: 'Look up identities.' },
  { resource: 'identity', action: 'update', description: 'Update permitted identity information.' },
  { resource: 'identity', action: 'manage', description: 'Manage identity lifecycle.' },
  { resource: 'identity', action: 'activate', description: 'Activate identities.' },
  { resource: 'identity', action: 'suspend', description: 'Suspend identities.' },
  { resource: 'identity', action: 'close', description: 'Close identities.' },
  { resource: 'identity', action: 'change-email', description: 'Manage identity email changes.' },
  { resource: 'identity', action: 'change-phone-number', description: 'Manage identity phone changes.' },

  // ---------------------------------------------------------------------------
  // Profile
  // ---------------------------------------------------------------------------

  { resource: 'profile', action: 'read', description: 'Read profiles.' },
  { resource: 'profile', action: 'update', description: 'Update own permitted profile information.' },
  { resource: 'profile', action: 'manage', description: 'Manage profiles.' },

  // ---------------------------------------------------------------------------
  // Authentication
  // ---------------------------------------------------------------------------

  { resource: 'authentication', action: 'read', description: 'Read authentication records.' },
  { resource: 'authentication', action: 'manage', description: 'Manage authentication lifecycle.' },
  { resource: 'authentication', action: 'reset-password', description: 'Initiate authorized password resets.' },
  { resource: 'authentication', action: 'unlock', description: 'Unlock eligible authentication accounts.' },
  { resource: 'authentication', action: 'revoke', description: 'Revoke authentication credentials.' },

  // ---------------------------------------------------------------------------
  // Sessions
  // ---------------------------------------------------------------------------

  { resource: 'session', action: 'read', description: 'Read session records.' },
  { resource: 'session', action: 'revoke', description: 'Revoke sessions.' },
  { resource: 'session', action: 'manage', description: 'Manage session lifecycle.' },

  // ---------------------------------------------------------------------------
  // Devices
  // ---------------------------------------------------------------------------

  { resource: 'device', action: 'read', description: 'Read registered devices.' },
  { resource: 'device', action: 'manage', description: 'Manage device records.' },
  { resource: 'device', action: 'revoke', description: 'Revoke device trust.' },

  // ---------------------------------------------------------------------------
  // Recovery and OTP
  // ---------------------------------------------------------------------------

  { resource: 'recovery', action: 'read', description: 'Read account recovery records.' },
  { resource: 'recovery', action: 'manage', description: 'Manage account recovery workflows.' },
  { resource: 'otp', action: 'read', description: 'Read OTP challenge metadata.' },
  { resource: 'otp', action: 'manage', description: 'Manage OTP challenge lifecycle.' },

  // ---------------------------------------------------------------------------
  // Verification
  // ---------------------------------------------------------------------------

  { resource: 'verification', action: 'read', description: 'Read verification records.' },
  { resource: 'verification', action: 'submit', description: 'Submit verification information.' },
  { resource: 'verification', action: 'review', description: 'Review verification submissions.' },
  { resource: 'verification', action: 'manage', description: 'Manage verification lifecycle.' },
  { resource: 'verification', action: 'approve', description: 'Approve eligible verification requests.' },
  { resource: 'verification', action: 'reject', description: 'Reject verification requests.' },

  // ---------------------------------------------------------------------------
  // Assets
  // ---------------------------------------------------------------------------

  { resource: 'asset', action: 'read', description: 'Read permitted assets.' },
  { resource: 'asset', action: 'upload', description: 'Upload owned assets.' },
  { resource: 'asset', action: 'manage', description: 'Manage asset records.' },
  { resource: 'asset', action: 'delete', description: 'Delete eligible assets.' },

  // ---------------------------------------------------------------------------
  // Traveller profiles and trust
  // ---------------------------------------------------------------------------

  { resource: 'traveller-profile', action: 'read', description: 'Read traveller profiles.' },
  { resource: 'traveller-profile', action: 'update', description: 'Update own traveller profile.' },
  { resource: 'traveller-profile', action: 'manage', description: 'Manage traveller profiles.' },

  { resource: 'trust', action: 'read', description: 'Read trust profiles and ratings.' },
  { resource: 'trust', action: 'rate', description: 'Submit eligible journey ratings.' },
  { resource: 'trust', action: 'manage', description: 'Manage trust records.' },

  // ---------------------------------------------------------------------------
  // Journey
  // ---------------------------------------------------------------------------

  { resource: 'journey', action: 'read', description: 'Read journeys.' },
  { resource: 'journey', action: 'create', description: 'Create journeys.' },
  { resource: 'journey', action: 'update', description: 'Update owned journeys.' },
  { resource: 'journey', action: 'cancel', description: 'Cancel eligible journeys.' },
  { resource: 'journey', action: 'manage', description: 'Manage journeys.' },

  // ---------------------------------------------------------------------------
  // Journey demand
  // ---------------------------------------------------------------------------

  { resource: 'demand', action: 'read', description: 'Read journey demands.' },
  { resource: 'demand', action: 'create', description: 'Create journey demands.' },
  { resource: 'demand', action: 'update', description: 'Update own journey demands.' },
  { resource: 'demand', action: 'cancel', description: 'Cancel own journey demands.' },
  { resource: 'demand', action: 'manage', description: 'Manage journey demands.' },

  // ---------------------------------------------------------------------------
  // Booking
  // ---------------------------------------------------------------------------

  { resource: 'booking', action: 'read', description: 'Read bookings.' },
  { resource: 'booking', action: 'create', description: 'Create bookings.' },
  { resource: 'booking', action: 'cancel', description: 'Cancel eligible bookings.' },
  { resource: 'booking', action: 'manage', description: 'Manage bookings.' },

  // ---------------------------------------------------------------------------
  // Boarding
  // ---------------------------------------------------------------------------

  { resource: 'boarding', action: 'read', description: 'Read boarding records.' },
  { resource: 'boarding', action: 'create', description: 'Create boarding records.' },
  { resource: 'boarding', action: 'open', description: 'Open boarding.' },
  { resource: 'boarding', action: 'start', description: 'Start boarding or journey operations.' },
  { resource: 'boarding', action: 'cancel', description: 'Cancel eligible boarding operations.' },
  { resource: 'boarding', action: 'manage', description: 'Manage boarding operations.' },
  { resource: 'boarding', action: 'board-provider', description: 'Confirm provider boarding.' },
  { resource: 'boarding', action: 'board-passenger', description: 'Confirm passenger boarding.' },
  { resource: 'boarding', action: 'confirm-passenger', description: 'Confirm passenger participation.' },
  { resource: 'boarding', action: 'passenger-no-show', description: 'Record passenger no-show.' },
  { resource: 'boarding', action: 'participant-withdraw', description: 'Withdraw a boarding participant.' },
  { resource: 'boarding', action: 'participant-remove', description: 'Remove an eligible boarding participant.' },

  // ---------------------------------------------------------------------------
  // Completion
  // ---------------------------------------------------------------------------

  { resource: 'completion', action: 'read', description: 'Read journey completion records.' },
  { resource: 'completion', action: 'manage', description: 'Manage journey completion workflow.' },
  { resource: 'completion', action: 'confirm', description: 'Submit eligible completion confirmation.' },

  // ---------------------------------------------------------------------------
  // Commercial commissions
  // ---------------------------------------------------------------------------

  { resource: 'commission', action: 'read', description: 'Read commission records.' },
  { resource: 'commission', action: 'manage', description: 'Manage commission configuration and records.' },
  { resource: 'commission', action: 'assess', description: 'Assess eligible commissions.' },

  // ---------------------------------------------------------------------------
  // Financial accounts and transactions
  // ---------------------------------------------------------------------------

  { resource: 'financial', action: 'read', description: 'Read financial information.' },
  { resource: 'financial', action: 'manage', description: 'Manage permitted financial operations.' },

  { resource: 'financial-account', action: 'read', description: 'Read financial accounts.' },
  { resource: 'financial-account', action: 'manage', description: 'Manage financial accounts.' },

  { resource: 'financial-transaction', action: 'read', description: 'Read financial transactions.' },
  { resource: 'financial-transaction', action: 'create', description: 'Create eligible financial transactions.' },
  { resource: 'financial-transaction', action: 'reverse', description: 'Reverse eligible transactions through controlled workflows.' },
  { resource: 'financial-transaction', action: 'manage', description: 'Manage financial transaction records.' },

  // ---------------------------------------------------------------------------
  // Payments
  // ---------------------------------------------------------------------------

  { resource: 'financial-payment', action: 'read', description: 'Read payment records.' },
  { resource: 'financial-payment', action: 'create', description: 'Initiate eligible payments.' },
  { resource: 'financial-payment', action: 'refund', description: 'Initiate eligible refunds through controlled workflows.' },
  { resource: 'financial-payment', action: 'manage', description: 'Manage payment records.' },

  // ---------------------------------------------------------------------------
  // Withdrawals and disbursements
  // ---------------------------------------------------------------------------

  { resource: 'financial-withdrawal', action: 'read', description: 'Read withdrawal requests.' },
  { resource: 'financial-withdrawal', action: 'create', description: 'Create own withdrawal requests.' },
  { resource: 'financial-withdrawal', action: 'approve', description: 'Approve eligible withdrawal requests.' },
  { resource: 'financial-withdrawal', action: 'reject', description: 'Reject withdrawal requests.' },
  { resource: 'financial-withdrawal', action: 'manage', description: 'Manage withdrawal workflows.' },

  { resource: 'financial-disbursement', action: 'read', description: 'Read disbursement records.' },
  { resource: 'financial-disbursement', action: 'create', description: 'Create disbursement instructions.' },
  { resource: 'financial-disbursement', action: 'execute', description: 'Execute eligible disbursements.' },
  { resource: 'financial-disbursement', action: 'retry', description: 'Retry eligible failed disbursements.' },
  { resource: 'financial-disbursement', action: 'manage', description: 'Manage disbursement workflows.' },

  // ---------------------------------------------------------------------------
  // Settlements
  // ---------------------------------------------------------------------------

  { resource: 'settlement', action: 'read', description: 'Read settlements.' },
  { resource: 'settlement', action: 'manage', description: 'Manage settlements.' },
  { resource: 'settlement', action: 'approve', description: 'Approve eligible settlements.' },
  { resource: 'settlement', action: 'process', description: 'Process eligible settlements.' },

  // ---------------------------------------------------------------------------
  // Messaging and notifications
  // ---------------------------------------------------------------------------

  { resource: 'messaging', action: 'read', description: 'Read permitted conversations and messages.' },
  { resource: 'messaging', action: 'create', description: 'Create conversations and messages.' },
  { resource: 'messaging', action: 'manage', description: 'Manage messaging operations.' },
  { resource: 'messaging', action: 'moderate', description: 'Moderate eligible messaging content.' },

  { resource: 'notification', action: 'read', description: 'Read notifications.' },
  { resource: 'notification', action: 'manage', description: 'Manage notification operations.' },
  { resource: 'notification', action: 'send', description: 'Send authorized notifications.' },

  // ---------------------------------------------------------------------------
  // Support
  // ---------------------------------------------------------------------------

  { resource: 'support', action: 'read', description: 'Read permitted support cases.' },
  { resource: 'support', action: 'create', description: 'Create support cases.' },
  { resource: 'support', action: 'manage', description: 'Manage support cases.' },
  { resource: 'support', action: 'assign', description: 'Assign support cases.' },
  { resource: 'support', action: 'close', description: 'Close support cases.' },

  // ---------------------------------------------------------------------------
  // Authorization
  // ---------------------------------------------------------------------------

  { resource: 'role', action: 'read', description: 'Read roles.' },
  { resource: 'role', action: 'assign', description: 'Assign roles through authorized workflows.' },
  { resource: 'role', action: 'revoke', description: 'Revoke roles through authorized workflows.' },
  { resource: 'role', action: 'manage', description: 'Manage role definitions.' },

  { resource: 'permission', action: 'read', description: 'Read permission definitions.' },
  { resource: 'permission', action: 'manage', description: 'Manage permission definitions.' },

  // ---------------------------------------------------------------------------
  // Administration and audit
  // ---------------------------------------------------------------------------

  { resource: 'admin', action: 'read', description: 'Read administrative records.' },
  { resource: 'admin', action: 'manage', description: 'Manage administrator appointments and access.' },

  { resource: 'audit', action: 'read', description: 'Read audit records.' },
  { resource: 'audit', action: 'export', description: 'Export authorized audit records.' },

  // ---------------------------------------------------------------------------
  // Platform ownership and system operations
  // ---------------------------------------------------------------------------

  { resource: 'platform-ownership', action: 'read', description: 'Read platform ownership information.' },
  { resource: 'platform-ownership', action: 'manage', description: 'Manage permitted platform ownership workflows.' },

  { resource: 'system', action: 'read', description: 'Read platform operational status.' },
  { resource: 'system', action: 'manage', description: 'Manage permitted platform configuration.' },
];

// =============================================================================
// 3. ROLE PERMISSION MATRIX
// =============================================================================
//
// MEMBER:
// - Ordinary member permissions.
//
// DRIVER:
// - Member permissions plus provider/driver capabilities.
// - Driver eligibility must still be checked by the relevant domain service.
//
// ADMIN:
// - Operational administration.
// - No permission to appoint another ADMIN or SUPER_ADMIN.
// - No platform ownership management.
//
// SUPER_ADMIN:
// - Every active permission in the canonical system permission catalogue.
//
// -----------------------------------------------------------------------------

const MEMBER_PERMISSIONS = [
  'identity:read',

  'profile:read',
  'profile:update',
  'traveller-profile:read',
  'traveller-profile:update',

  'journey:read',

  'demand:read',
  'demand:create',
  'demand:update',
  'demand:cancel',

  'booking:read',
  'booking:create',
  'booking:cancel',

  'boarding:read',
  'boarding:confirm-passenger',

  'verification:read',
  'verification:submit',

  'asset:read',
  'asset:upload',

  'trust:read',
  'trust:rate',

  'financial-account:read',
  'financial-transaction:read',
  'financial-payment:read',
  'financial-withdrawal:read',
  'financial-withdrawal:create',

  'completion:read',

  'messaging:read',
  'messaging:create',

  'notification:read',

  'support:read',
  'support:create',
] as const;

const DRIVER_ADDITIONAL_PERMISSIONS = [
  'journey:create',
  'journey:update',
  'journey:cancel',
  'journey:manage',

  // boarding:read is inherited from MEMBER_PERMISSIONS.
  'boarding:create',
  'boarding:open',
  'boarding:start',
  'boarding:cancel',
  'boarding:board-provider',
  'boarding:board-passenger',
  'boarding:passenger-no-show',
  'boarding:participant-withdraw',
  'boarding:participant-remove',
  'boarding:manage',

  'completion:confirm',
] as const;

const ADMIN_PERMISSIONS = [
  // Identity operations
  'identity:read',
  'identity:lookup',
  'identity:update',
  'identity:manage',
  'identity:activate',
  'identity:suspend',
  'identity:change-email',
  'identity:change-phone-number',

  // Profile
  'profile:read',
  'profile:manage',
  'traveller-profile:read',
  'traveller-profile:manage',

  // Verification
  'verification:read',
  'verification:review',
  'verification:approve',
  'verification:reject',
  'verification:manage',

  // Assets and trust
  'asset:read',
  'asset:manage',
  'trust:read',
  'trust:manage',

  // Journey operations
  'journey:read',
  'journey:manage',
  'demand:read',
  'demand:manage',
  'booking:read',
  'booking:manage',
  'boarding:read',
  'boarding:manage',
  'completion:read',
  'completion:manage',

  // Commercial
  'commission:read',
  'commission:manage',
  'commission:assess',

  // Financial operations
  'financial:read',
  'financial-account:read',
  'financial-transaction:read',
  'financial-payment:read',
  'financial-withdrawal:read',
  'financial-withdrawal:approve',
  'financial-withdrawal:reject',
  'financial-withdrawal:manage',
  'financial-disbursement:read',
  'financial-disbursement:manage',
  'settlement:read',
  'settlement:manage',
  'settlement:approve',
  'settlement:process',

  // Communications and support
  'messaging:read',
  'messaging:moderate',
  'messaging:manage',
  'notification:read',
  'notification:manage',
  'notification:send',
  'support:read',
  'support:manage',
  'support:assign',
  'support:close',

  // Limited administrative visibility
  'role:read',
  'permission:read',
  'admin:read',
  'audit:read',
  'system:read',
] as const;

const ROLE_PERMISSION_MAP: Record<string, readonly string[]> = {
  MEMBER: MEMBER_PERMISSIONS,

  DRIVER: [
    ...MEMBER_PERMISSIONS,
    ...DRIVER_ADDITIONAL_PERMISSIONS,
  ],

  ADMIN: ADMIN_PERMISSIONS,

  SUPER_ADMIN: PERMISSION_DEFINITIONS.map(
    (permission) => `${permission.resource}:${permission.action}`,
  ),
};

// Resolve permission records through one checked lookup. With
// noUncheckedIndexedAccess enabled, Record indexing is correctly treated as
// potentially undefined; this helper narrows the result before use.
type SeedPermission = {
  id: string;
  code: string;
};

function requirePermission(
  permissions: Readonly<Record<string, SeedPermission>>,
  permissionCode: string,
): SeedPermission {
  const permission = permissions[permissionCode];

  if (permission === undefined) {
    throw new Error(`Permission not found: ${permissionCode}`);
  }

  return permission;
}

// =============================================================================
// 4. VALIDATE PERMISSION CATALOGUE AND MATRIX
// =============================================================================

function validateDefinitions(): void {
  const codes = PERMISSION_DEFINITIONS.map(
    ({ resource, action }) => `${resource}:${action}`,
  );

  if (new Set(codes).size !== codes.length) {
    throw new Error(
      'Duplicate permission code found in PERMISSION_DEFINITIONS.',
    );
  }

  for (const role of ROLE_DEFINITIONS) {
    if (!ROLE_PERMISSION_MAP[role.code]) {
      throw new Error(
        `Missing permission mapping for role ${role.code}.`,
      );
    }
  }

  for (const [roleCode, permissionCodes] of Object.entries(
    ROLE_PERMISSION_MAP,
  )) {
    if (new Set(permissionCodes).size !== permissionCodes.length) {
      throw new Error(
        `Duplicate permission assignment found for role ${roleCode}.`,
      );
    }

    for (const permissionCode of permissionCodes) {
      if (!codes.includes(permissionCode)) {
        throw new Error(
          `Unknown permission "${permissionCode}" assigned to ${roleCode}.`,
        );
      }
    }
  }

  const superAdminPermissions = ROLE_PERMISSION_MAP['SUPER_ADMIN'];

  if (superAdminPermissions === undefined) {
    throw new Error(
      'Missing permission mapping for SUPER_ADMIN.',
    );
  }

  if (superAdminPermissions.length !== codes.length) {
    throw new Error(
      'SUPER_ADMIN must receive every registered system permission.',
    );
  }
}

// =============================================================================
// 5. SEED EXECUTION
// =============================================================================

async function main(): Promise<void> {
  console.log('==============================================');
  console.log('SisiMove authorization bootstrap');
  console.log('==============================================');

  validateDefinitions();

  const now = new Date();

  await prisma.$transaction(
    async (tx) => {
      // -----------------------------------------------------------------------
      // 5.1 Roles
      // -----------------------------------------------------------------------

      const roles: Record<string, { id: string; code: string }> = {};

      for (const definition of ROLE_DEFINITIONS) {
        const role = await tx.role.upsert({
          where: {
            code: definition.code,
          },
          update: {
            name: definition.name,
            description: definition.description,
            displayOrder: definition.displayOrder,
            isSystem: true,
            isActive: true,
          },
          create: {
            publicId: `SM-ROLE-${definition.code}`,
            code: definition.code,
            name: definition.name,
            description: definition.description,
            displayOrder: definition.displayOrder,
            isSystem: true,
            isActive: true,
          },
        });

        roles[definition.code] = {
          id: role.id,
          code: role.code,
        };
      }

      // -----------------------------------------------------------------------
      // 5.2 Permission definitions
      // -----------------------------------------------------------------------

      const permissions: Record<
        string,
        { id: string; code: string }
      > = {};

      for (const definition of PERMISSION_DEFINITIONS) {
        const code = `${definition.resource}:${definition.action}`;

        const permission = await tx.permission.upsert({
          where: {
            code,
          },
          update: {
            name: `${definition.resource} ${definition.action}`,
            resource: definition.resource,
            action: definition.action,
            description: definition.description,
            isSystem: true,
            isActive: true,
          },
          create: {
            publicId:
              `SM-PERM-${definition.resource.toUpperCase()}-` +
              definition.action.toUpperCase(),
            code,
            name: `${definition.resource} ${definition.action}`,
            resource: definition.resource,
            action: definition.action,
            description: definition.description,
            isSystem: true,
            isActive: true,
          },
        });

        permissions[code] = {
          id: permission.id,
          code: permission.code,
        };
      }

      // -----------------------------------------------------------------------
      // 5.3 Role-permission reconciliation
      // -----------------------------------------------------------------------
      //
      // Upsert required grants.
      // Remove stale grants from these four system roles.
      // Do not delete custom permissions or custom roles.
      // -----------------------------------------------------------------------

      for (const [roleCode, permissionCodes] of Object.entries(
        ROLE_PERMISSION_MAP,
      )) {
        const role = roles[roleCode];

        if (!role) {
          throw new Error(`Role not found: ${roleCode}`);
        }

        const allowedPermissionIds = permissionCodes.map(
          (code) => requirePermission(permissions, code).id,
        );

        for (const permissionCode of permissionCodes) {
          const permission = requirePermission(
            permissions,
            permissionCode,
          );

          await tx.rolePermission.upsert({
            where: {
              roleId_permissionId: {
                roleId: role.id,
                permissionId: permission.id,
              },
            },
            update: {},
            create: {
              publicId:
                `SM-RP-${roleCode}-` +
                permissionCode.replace(/:/g, '-').toUpperCase(),
              roleId: role.id,
              permissionId: permission.id,
            },
          });
        }

        await tx.rolePermission.deleteMany({
          where: {
            roleId: role.id,
            permissionId: {
              notIn: allowedPermissionIds,
            },
          },
        });
      }

      // -----------------------------------------------------------------------
      // 5.4 Initial Platform Owner identity
      // -----------------------------------------------------------------------
      //
      // The public ID must be identical to the protected Platform Ownership
      // configuration. This seed must not silently change an existing
      // Identity.publicId.
      // -----------------------------------------------------------------------

      const existingOwnerByPublicId = await tx.identity.findUnique({
        where: {
          publicId: OWNER_PUBLIC_ID,
        },
      });

      const existingOwnerByEmail = await tx.identity.findUnique({
        where: {
          email: OWNER_EMAIL,
        },
      });

      const existingOwnerByPhone = await tx.identity.findUnique({
        where: {
          phoneNumber: OWNER_PHONE,
        },
      });

      if (
        existingOwnerByEmail &&
        existingOwnerByEmail.publicId !== OWNER_PUBLIC_ID
      ) {
        throw new Error(
          'SUPER_ADMIN_EMAIL already belongs to a different identity. ' +
          'Do not take over an existing identity by email.',
        );
      }

      if (
        existingOwnerByPhone &&
        existingOwnerByPhone.publicId !== OWNER_PUBLIC_ID
      ) {
        throw new Error(
          'SUPER_ADMIN_PHONE_NUMBER already belongs to a different identity.',
        );
      }

      let owner;

      if (existingOwnerByPublicId) {
        owner = await tx.identity.update({
          where: {
            id: existingOwnerByPublicId.id,
          },
          data: {
            email: OWNER_EMAIL,
            phoneNumber: OWNER_PHONE,
          },
        });
      } else {
        owner = await tx.identity.create({
          data: {
            publicId: OWNER_PUBLIC_ID,
            email: OWNER_EMAIL,
            phoneNumber: OWNER_PHONE,
            status: IdentityStatus.ACTIVE,
            activatedAt: now,
          },
        });
      }

      // Do not silently reactivate a suspended or closed owner identity.
      if (owner.status !== IdentityStatus.ACTIVE) {
        throw new Error(
          `The configured Platform Owner identity is ${owner.status}. ` +
          'Resolve its lifecycle through the authorized identity workflow.',
        );
      }

      if (owner.suspendedAt || owner.closedAt) {
        throw new Error(
          'The configured Platform Owner identity has a suspended or closed timestamp.',
        );
      }

      // -----------------------------------------------------------------------
      // 5.5 Super Admin authentication
      // -----------------------------------------------------------------------
      //
      // Initial run:
      // - Creates the authentication record with the configured password.
      //
      // Subsequent runs:
      // - Preserve the existing password.
      //
      // Intentional password reset:
      // - Set SEED_RESET_SUPER_ADMIN_PASSWORD=true.
      // -----------------------------------------------------------------------

      const existingAuthentication =
        await tx.authentication.findUnique({
          where: {
            identityPublicId: owner.publicId,
          },
        });

      if (!existingAuthentication) {
        const ownerPasswordHash = await bcrypt.hash(
          OWNER_PASSWORD,
          BCRYPT_ROUNDS,
        );

        await tx.authentication.create({
          data: {
            publicId: `SM-AUTH-${owner.publicId}`,
            identityPublicId: owner.publicId,
            status: AuthenticationStatus.ACTIVE,
            passwordHash: ownerPasswordHash,
            passwordVersion: 1,
            passwordChangedAt: now,
            passwordMustChange: false,
            failedAuthenticationCount: 0,
            lockedAt: null,
            lockedUntil: null,
            lockReason: null,
            createdAt: now,
          },
        });
      } else if (RESET_OWNER_PASSWORD) {
        const ownerPasswordHash = await bcrypt.hash(
          OWNER_PASSWORD,
          BCRYPT_ROUNDS,
        );

        await tx.authentication.update({
          where: {
            id: existingAuthentication.id,
          },
          data: {
            status: AuthenticationStatus.ACTIVE,
            passwordHash: ownerPasswordHash,
            passwordVersion: {
              increment: 1,
            },
            passwordChangedAt: now,
            passwordMustChange: false,
            failedAuthenticationCount: 0,
            lastFailedAuthenticationAt: null,
            lockedAt: null,
            lockedUntil: null,
            lockReason: null,
          },
        });
      }

      // -----------------------------------------------------------------------
      // 5.6 SUPER_ADMIN IdentityRole assignment
      // -----------------------------------------------------------------------
      //
      // Bootstrap assignment is system-attributed, so assignedById is null.
      // The role is not assigned through public registration.
      //
      // Existing revoked or expired assignments are never silently revived.
      // -----------------------------------------------------------------------

      const superAdminRole = roles.SUPER_ADMIN;

      if (!superAdminRole) {
        throw new Error('SUPER_ADMIN role was not created.');
      }

      const existingSuperAdminAssignments =
        await tx.identityRole.findMany({
          where: {
            identityId: owner.id,
            roleId: superAdminRole.id,
          },
          orderBy: {
            assignedAt: 'desc',
          },
        });

      const activeSuperAdminAssignment =
        existingSuperAdminAssignments.find(
          (assignment) =>
            assignment.revokedAt === null &&
            (
              assignment.expiresAt === null ||
              assignment.expiresAt > now
            ),
        );

      if (!activeSuperAdminAssignment) {
        const latestAssignment = existingSuperAdminAssignments[0];

        if (
          latestAssignment &&
          latestAssignment.revokedAt !== null
        ) {
          throw new Error(
            'The configured Platform Owner has a revoked SUPER_ADMIN assignment. ' +
            'Restore it only through an explicit, audited authorization procedure.',
          );
        }

        if (
          latestAssignment?.expiresAt &&
          latestAssignment.expiresAt <= now
        ) {
          throw new Error(
            'The configured Platform Owner SUPER_ADMIN assignment has expired. ' +
            'Resolve it through an explicit, audited authorization procedure.',
          );
        }

        await tx.identityRole.create({
          data: {
            publicId:
              `SM-IR-SUPER-ADMIN-${randomUUID()}`,
            identityId: owner.id,
            roleId: superAdminRole.id,
            assignedById: null,
            assignedAt: now,
            expiresAt: null,
            revokedAt: null,
            revokedById: null,
          },
        });
      }

      // -----------------------------------------------------------------------
      // 5.7 Final authorization integrity checks
      // -----------------------------------------------------------------------

      const superAdminGrants =
        await tx.rolePermission.count({
          where: {
            roleId: superAdminRole.id,
            permission: {
              isActive: true,
              isSystem: true,
            },
          },
        });

      const expectedSuperAdminGrantCount =
        PERMISSION_DEFINITIONS.length;

      if (superAdminGrants !== expectedSuperAdminGrantCount) {
        throw new Error(
          `SUPER_ADMIN permission mismatch. ` +
          `Expected ${expectedSuperAdminGrantCount}, found ${superAdminGrants}.`,
        );
      }

      const ownerRoleAssignment =
        await tx.identityRole.findFirst({
          where: {
            identityId: owner.id,
            roleId: superAdminRole.id,
            revokedAt: null,
            OR: [
              { expiresAt: null },
              { expiresAt: { gt: now } },
            ],
          },
        });

      if (!ownerRoleAssignment) {
        throw new Error(
          'Initial Platform Owner does not have an active SUPER_ADMIN assignment.',
        );
      }

      console.log('Authorization bootstrap completed inside transaction.');
    },
    {
      maxWait: 10_000,
      timeout: 60_000,
      isolationLevel: Prisma.TransactionIsolationLevel.Serializable,
    },
  );

  // ---------------------------------------------------------------------------
  // 6. SAFE SUMMARY
  // ---------------------------------------------------------------------------
  //
  // Never log the password or password hash.
  // ---------------------------------------------------------------------------

  console.log('');
  console.log('==============================================');
  console.log('SISIMOVE AUTHORIZATION SEED COMPLETE');
  console.log('==============================================');

  console.log(`Owner Identity Public ID: ${OWNER_PUBLIC_ID}`);
  console.log(`Super Admin Login Email:  ${OWNER_EMAIL}`);
  console.log(`Super Admin Phone:        ${OWNER_PHONE}`);
  console.log(`System Roles:              ${ROLE_DEFINITIONS.length}`);
  console.log(`System Permissions:        ${PERMISSION_DEFINITIONS.length}`);

  console.log('');
  console.log('Role acquisition policy:');
  console.log('  MEMBER       Successful member registration');
  console.log('  DRIVER       Driver verification and approval');
  console.log('  ADMIN        Explicit Super Admin appointment');
  console.log('  SUPER_ADMIN  Protected initial owner bootstrap');

  console.log('');
  console.log('Super Admin password: configured; not displayed.');
  console.log('Existing password reset: ' + (RESET_OWNER_PASSWORD ? 'performed if authentication existed' : 'not requested'));

  console.log('');
  console.log('Remember: the Super Admin role does not bypass domain security rules.');
  console.log('==============================================');
}

main()
  .catch((error: unknown) => {
    console.error('SisiMove authorization seed failed.');
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
