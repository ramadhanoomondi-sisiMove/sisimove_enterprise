
import type {
  AdminIdentity,
} from '@/features/admin/access-control/identities/models';

import { IdentityDate, IdentityStatusBadge } from '../shared';

interface IdentityRecentActivityProps {
  readonly identities: readonly AdminIdentity[];
  readonly maxItems?: number;
}

function getTimestamp(value: string): number {
  const timestamp = new Date(value).getTime();

  return Number.isFinite(timestamp) ? timestamp : 0;
}

function getRecentIdentities(
  identities: readonly AdminIdentity[],
  maxItems: number,
): AdminIdentity[] {
  return [...identities]
    .sort((first, second) => {
      const updatedDifference =
        getTimestamp(second.updatedAt) -
        getTimestamp(first.updatedAt);

      if (updatedDifference !== 0) {
        return updatedDifference;
      }

      return (
        getTimestamp(second.createdAt) -
        getTimestamp(first.createdAt)
      );
    })
    .slice(0, maxItems);
}

export function IdentityRecentActivity({
  identities,
  maxItems = 5,
}: IdentityRecentActivityProps) {
  const recentIdentities = getRecentIdentities(
    identities,
    Math.max(0, maxItems),
  );

  return (
    <section className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
      <div className="mb-5">
        <h3 className="text-base font-semibold text-[var(--foreground)]">
          Recent identity updates
        </h3>

        <p className="mt-1 text-sm text-[var(--foreground-muted)]">
          Most recently updated records from the loaded directory results.
        </p>
      </div>

      {recentIdentities.length === 0 ? (
        <p className="py-6 text-center text-sm text-[var(--foreground-muted)]">
          No identity records are available.
        </p>
      ) : (
        <div className="divide-y divide-[var(--border-subtle)]">
          {recentIdentities.map((identity) => (
            <div
              key={identity.publicId}
              className="flex flex-col gap-3 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-[var(--foreground)]">
                  {identity.email}
                </p>

                <p className="mt-1 truncate font-mono text-xs text-[var(--foreground-muted)]">
                  {identity.publicId}
                </p>

                <p className="mt-1 text-xs text-[var(--foreground-muted)]">
                  {identity.phoneNumber}
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-3 sm:justify-end">
                <IdentityStatusBadge status={identity.status} />

                <div className="text-xs text-[var(--foreground-muted)]">
                  <span className="mr-1">Updated</span>
                  <IdentityDate
                    value={identity.updatedAt}
                    format="datetime"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default IdentityRecentActivity;
