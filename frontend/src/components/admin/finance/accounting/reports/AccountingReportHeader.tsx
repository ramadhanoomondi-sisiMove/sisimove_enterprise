
/**
 * -----------------------------------------------------------------------------
 * sisiMove Admin — Accounting Report Header
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 * - Present the identity of the selected Accounting report.
 * - Display report navigation breadcrumbs.
 * - Delegate section heading presentation to AccountingSectionHeader.
 * - Support report-specific actions and supporting content.
 *
 * Architecture:
 * - Reuses AccountingBreadcrumbs.
 * - Reuses AccountingSectionHeader.
 * - Contains no report calculations or data fetching.
 *
 * -----------------------------------------------------------------------------
 */

import type { ReactNode } from 'react';

// =============================================================================
// Shared Accounting Components
// =============================================================================

import {
  AccountingBreadcrumbs,
} from '../layout/AccountingBreadcrumbs';

import type {
  AccountingBreadcrumbItem,
} from '../layout/AccountingBreadcrumbs';

import {
  AccountingSectionHeader,
} from '../layout/AccountingSectionHeader';

// =============================================================================
// Types
// =============================================================================

export interface AccountingReportHeaderProps {
  readonly title: string;

  readonly description?: string;

  readonly breadcrumbs?: readonly AccountingBreadcrumbItem[];

  readonly actions?: ReactNode;

  readonly supportingContent?: ReactNode;

  readonly className?: string;

  readonly headingLevel?: 2 | 3 | 4;
}

// =============================================================================
// Component
// =============================================================================

export function AccountingReportHeader({
  title,
  description,
  breadcrumbs,
  actions,
  supportingContent,
  className,
  headingLevel = 2,
}: AccountingReportHeaderProps) {
  return (
    <div
      className={[
        'flex flex-col gap-3',
        className,
      ].filter(Boolean).join(' ')}
    >
      {breadcrumbs && breadcrumbs.length > 0 && (
        <AccountingBreadcrumbs
          items={breadcrumbs}
          ariaLabel="Accounting report navigation"
        />
      )}

      <AccountingSectionHeader
        title={title}
        description={description}
        actions={actions}
        supportingContent={supportingContent}
        headingLevel={headingLevel}
      />
    </div>
  );
}

// =============================================================================
// Default Export
// =============================================================================

export default AccountingReportHeader;
