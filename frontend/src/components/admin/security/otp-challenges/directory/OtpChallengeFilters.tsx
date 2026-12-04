
'use client';

import {
  AdminOtpChallengePurpose,
  AdminOtpChallengeStatus,
} from '@/features/admin/security/otp-challenges';

import type {
  AdminOtpChallengeFilters as AdminOtpChallengeFilterValues,
} from '@/features/admin/security/otp-challenges/models';

import { cn } from '@/foundation/utils/cn';

export interface OtpChallengeFiltersProps {
  readonly filters: AdminOtpChallengeFilterValues;
  readonly onChange: (
    changes: Partial<AdminOtpChallengeFilterValues>,
  ) => void;
  readonly disabled?: boolean;
  readonly className?: string;
}

const SELECT_CLASS =
  'h-10 w-full rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--background)] px-3 text-sm text-[var(--foreground)] outline-none transition-colors focus-visible:border-[var(--brand)] focus-visible:ring-2 focus-visible:ring-[var(--brand)]/20 disabled:cursor-not-allowed disabled:opacity-50';

export function OtpChallengeFilters({
  filters,
  onChange,
  disabled = false,
  className,
}: OtpChallengeFiltersProps) {
  return (
    <div
      className={cn(
        'grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-5',
        className,
      )}
    >
      <div>
        <label
          htmlFor="otp-challenge-status-filter"
          className="mb-1.5 block text-xs font-medium text-[var(--foreground-secondary)]"
        >
          Status
        </label>

        <select
          id="otp-challenge-status-filter"
          className={SELECT_CLASS}
          value={filters.status ?? ''}
          disabled={disabled}
          onChange={(event) =>
            onChange({
              status: event.target.value
                ? event.target.value as AdminOtpChallengeStatus
                : null,
            })
          }
        >
          <option value="">All statuses</option>
          {Object.values(AdminOtpChallengeStatus).map((status) => (
            <option key={status} value={status}>
              {status.replaceAll('_', ' ')}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="otp-challenge-purpose-filter"
          className="mb-1.5 block text-xs font-medium text-[var(--foreground-secondary)]"
        >
          Purpose
        </label>

        <select
          id="otp-challenge-purpose-filter"
          className={SELECT_CLASS}
          value={filters.purpose ?? ''}
          disabled={disabled}
          onChange={(event) =>
            onChange({
              purpose: event.target.value
                ? event.target.value as AdminOtpChallengePurpose
                : null,
            })
          }
        >
          <option value="">All purposes</option>
          {Object.values(AdminOtpChallengePurpose).map((purpose) => (
            <option key={purpose} value={purpose}>
              {purpose.replaceAll('_', ' ')}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="otp-challenge-created-from"
          className="mb-1.5 block text-xs font-medium text-[var(--foreground-secondary)]"
        >
          Created from
        </label>

        <input
          id="otp-challenge-created-from"
          type="date"
          className={SELECT_CLASS}
          value={filters.createdFrom ?? ''}
          disabled={disabled}
          onChange={(event) =>
            onChange({ createdFrom: event.target.value || null })
          }
        />
      </div>

      <div>
        <label
          htmlFor="otp-challenge-created-to"
          className="mb-1.5 block text-xs font-medium text-[var(--foreground-secondary)]"
        >
          Created to
        </label>

        <input
          id="otp-challenge-created-to"
          type="date"
          className={SELECT_CLASS}
          value={filters.createdTo ?? ''}
          disabled={disabled}
          min={filters.createdFrom ?? undefined}
          onChange={(event) =>
            onChange({ createdTo: event.target.value || null })
          }
        />
      </div>

      <div>
        <label
          htmlFor="otp-challenge-expired-filter"
          className="mb-1.5 block text-xs font-medium text-[var(--foreground-secondary)]"
        >
          Expiration
        </label>

        <select
          id="otp-challenge-expired-filter"
          className={SELECT_CLASS}
          value={
            filters.expired === null
              ? ''
              : filters.expired
                ? 'true'
                : 'false'
          }
          disabled={disabled}
          onChange={(event) =>
            onChange({
              expired:
                event.target.value === ''
                  ? null
                  : event.target.value === 'true',
            })
          }
        >
          <option value="">All challenges</option>
          <option value="true">Expired</option>
          <option value="false">Not expired</option>
        </select>
      </div>
    </div>
  );
}
