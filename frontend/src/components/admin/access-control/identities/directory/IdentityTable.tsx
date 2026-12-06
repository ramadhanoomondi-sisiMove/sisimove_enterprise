
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Identity Table
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Display the Identity directory records.
// - Present consistent column headings.
// - Delegate individual row rendering to IdentityTableRow.
// - Preserve navigation through IdentityDetailLink.
//
// Architecture:
// - AdminIdentity is the source of directory records.
// - IdentityTableRow owns individual row presentation.
// - IdentityDetailLink owns identity detail navigation.
//
// -----------------------------------------------------------------------------

import type {
  AdminIdentity,
} from '@/features/admin/access-control/identities/models';

import {
  IdentityTableRow,
} from './IdentityTableRow';

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

export interface IdentityTableProps {
  readonly identities: readonly AdminIdentity[];
}

// -----------------------------------------------------------------------------
// Identity Table
// -----------------------------------------------------------------------------

export function IdentityTable({
  identities,
}: IdentityTableProps) {
  return (
    <div className="overflow-x-auto rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)]">
      <table className="w-full min-w-[1000px] border-collapse text-left">

        {/* Table Header */}

        <thead className="bg-[var(--background-subtle)]">
          <tr className="border-b border-[var(--border)]">

            <th
              scope="col"
              className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-muted)]"
            >
              Public ID
            </th>

            <th
              scope="col"
              className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-muted)]"
            >
              Email
            </th>

            <th
              scope="col"
              className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-muted)]"
            >
              Phone number
            </th>

            <th
              scope="col"
              className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-muted)]"
            >
              Status
            </th>

            <th
              scope="col"
              className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-muted)]"
            >
              Roles
            </th>

            <th
              scope="col"
              className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-muted)]"
            >
              Created
            </th>

            <th
              scope="col"
              className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wide text-[var(--foreground-muted)]"
            >
              Actions
            </th>

          </tr>
        </thead>

        {/* Table Body */}

        <tbody className="divide-y divide-[var(--border-subtle)]">
          {identities.map((identity) => (
            <IdentityTableRow
              key={identity.publicId}
              identity={identity}
            />
          ))}
        </tbody>

      </table>
    </div>
  );
}
