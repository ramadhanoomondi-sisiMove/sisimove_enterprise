
import type { AdminAuthentication } from '@/features/admin/security/authentications/models';

import { AuthenticationTableRow } from './AuthenticationTableRow';

export interface AuthenticationTableProps {
  readonly authentications: readonly AdminAuthentication[];
  readonly getDetailHref: (authentication: AdminAuthentication) => string;
  readonly getIdentityHref: (identityPublicId: string) => string;
  readonly hasActiveFilters?: boolean;
}

export function AuthenticationTable({
  authentications,
  getDetailHref,
  getIdentityHref,
  hasActiveFilters = false,
}: AuthenticationTableProps) {
  if (authentications.length === 0) {
    return (
      <div
        className="rounded-lg border border-dashed border-border px-6 py-12 text-center"
        role="status"
      >
        <h3 className="text-sm font-semibold text-foreground">
          {hasActiveFilters
            ? 'No matching authentication records'
            : 'No authentication records available'}
        </h3>

        <p className="mt-1 text-sm text-muted-foreground">
          {hasActiveFilters
            ? 'Try adjusting or clearing your filters.'
            : 'Authentication records will appear here when available.'}
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-lg border border-border bg-card">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px] border-collapse text-left text-sm">
          <caption className="sr-only">
            Authentication records, including identity, status, security
            information, and creation date.
          </caption>

          <thead className="bg-muted/50">
            <tr className="border-b border-border">
              <th scope="col" className="px-4 py-3 font-semibold">
                Authentication
              </th>

              <th scope="col" className="px-4 py-3 font-semibold">
                Identity
              </th>

              <th scope="col" className="px-4 py-3 font-semibold">
                Status
              </th>

              <th scope="col" className="px-4 py-3 font-semibold">
                Failed attempts
              </th>

              <th scope="col" className="px-4 py-3 font-semibold">
                Lock state
              </th>

              <th scope="col" className="px-4 py-3 font-semibold">
                Password
              </th>

              <th scope="col" className="px-4 py-3 font-semibold">
                Created
              </th>

              <th scope="col" className="px-4 py-3 text-right font-semibold">
                Action
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-border">
            {authentications.map((authentication) => (
              <AuthenticationTableRow
                key={authentication.publicId}
                authentication={authentication}
                detailHref={getDetailHref(authentication)}
                getIdentityHref={getIdentityHref}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
