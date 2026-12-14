
'use client';

import { useMemo } from 'react';

import {
  Card,
  EmptyState,
} from '@/components/ui';

export interface AdminPlatformOwnershipMetadataViewerProps {
  metadata?: Record<string, unknown> | null;
  title?: string;
  description?: string;
  defaultExpanded?: boolean;
  className?: string;
}

/**
 * Safely serialize metadata for administrative inspection.
 */
function serializeMetadata(
  metadata: Record<string, unknown>,
): string {
  try {
    return JSON.stringify(metadata, null, 2) ?? '{}';
  } catch {
    return 'Metadata could not be serialized.';
  }
}

/**
 * Read-only metadata viewer for ownership records and audit events.
 */
export function AdminPlatformOwnershipMetadataViewer({
  metadata,
  title = 'Metadata',
  description = 'Additional information associated with this ownership record.',
  defaultExpanded = true,
  className,
}: AdminPlatformOwnershipMetadataViewerProps) {
  const serializedMetadata = useMemo(
    () => (metadata ? serializeMetadata(metadata) : null),
    [metadata],
  );

  const hasMetadata =
    metadata !== null &&
    metadata !== undefined &&
    Object.keys(metadata).length > 0;

  if (!hasMetadata) {
    return (
      <Card padding="md" className={className}>
        <EmptyState
          title="No metadata available"
          description="This record does not contain additional metadata."
          className="py-6"
        />
      </Card>
    );
  }

  return (
    <Card padding="md" className={className}>
      <details open={defaultExpanded}>
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-semibold text-[var(--foreground)]">
              {title}
            </h3>

            <p className="mt-1 text-xs text-[var(--foreground-muted)]">
              {description}
            </p>
          </div>

          <span
            aria-hidden="true"
            className="text-xs font-medium text-[var(--brand)]"
          >
            Expand / Collapse
          </span>
        </summary>

        <pre className="mt-4 max-h-96 overflow-auto rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--background-subtle)] p-4 text-xs leading-6 text-[var(--foreground-secondary)]">
          <code>{serializedMetadata}</code>
        </pre>
      </details>
    </Card>
  );
}
