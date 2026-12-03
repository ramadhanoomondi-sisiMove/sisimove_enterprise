
import { Card } from '@/components/ui';
import { cn } from '@/foundation/utils/cn';

import type {
  AdminAuthenticationStatus,
} from '@/features/admin/security/authentications/models';

import {
  AuthenticationDate,
  AuthenticationIdentityLink,
  AuthenticationStatusBadge,
} from '../shared';

// =============================================================================
// Types
// =============================================================================

export interface AuthenticationRecentActivityItem {
  readonly publicId: string;
  readonly identityPublicId: string;
  readonly status: AdminAuthenticationStatus;
  readonly createdAt: string;
  readonly href: string;
  readonly description?: string;
}

export interface AuthenticationRecentActivityProps {
  readonly items: readonly AuthenticationRecentActivityItem[];
  readonly title?: string;
  readonly description?: string;
  readonly emptyMessage?: string;
  readonly className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function AuthenticationRecentActivity({
  items,
  title = 'Recent authentication records',
  description = 'Recently created authentication records supplied by the parent.',
  emptyMessage = 'No recent authentication records are available.',
  className,
}: AuthenticationRecentActivityProps) {
  return (
    <Card
      padding="md"
      className={cn('min-w-0 shadow-none', className)}
    >
      <div className="mb-5 space-y-1">
        <h3 className="text-base font-semibold text-[var(--foreground)]">
          {title}
        </h3>

        <p className="text-sm leading-5 text-[var(--foreground-secondary)]">
          {description}
        </p>
      </div>

      {items.length === 0 ? (
        <p className="py-6 text-sm text-[var(--foreground-muted)]">
          {emptyMessage}
        </p>
      ) : (
        <ul className="divide-y divide-[var(--border-subtle)]">
          {items.map((item) => (
            <li
              key={item.publicId}
              className="flex min-w-0 flex-col gap-3 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0 space-y-2">
                <AuthenticationIdentityLink
                  href={item.href}
                  identityPublicId={item.identityPublicId}
                />

                <p className="text-sm text-[var(--foreground-secondary)]">
                  {item.description ?? 'Authentication record created'}
                </p>

                <AuthenticationDate
                  value={item.createdAt}
                  format="dateTime"
                />
              </div>

              <div className="shrink-0">
                <AuthenticationStatusBadge
                  status={item.status}
                />
              </div>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}

export default AuthenticationRecentActivity;
