
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Notification Delivery Provider Panel
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 *
 * - Display the delivery provider reference.
 * - Clearly indicate when no provider reference is available.
 * - Allow administrators to copy the provider reference.
 * - Keep provider information presentation separate from delivery operations.
 *
 * -------------------------------------------------------------------------- */

import {
  Button,
} from '@/components/ui';

import {
  cn,
} from '@/foundation/utils/cn';

// =============================================================================
// Types
// =============================================================================

export interface NotificationDeliveryProviderPanelProps {
  readonly providerReference?: string | null;
  readonly className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function NotificationDeliveryProviderPanel({
  providerReference,
  className,
}: NotificationDeliveryProviderPanelProps) {
  const normalizedReference = providerReference?.trim() ?? '';
  const hasProviderReference = normalizedReference.length > 0;

  const handleCopyReference = () => {
    if (!hasProviderReference || !navigator.clipboard?.writeText) {
      return;
    }

    void navigator.clipboard.writeText(normalizedReference);
  };

  return (
    <section
      aria-labelledby="notification-delivery-provider-heading"
      className={cn(
        'rounded-xl border border-[var(--border)]',
        'bg-[var(--surface)] p-5',
        className,
      )}
    >
      {/* Panel Header */}

      <div className="space-y-1">
        <h3
          id="notification-delivery-provider-heading"
          className="text-sm font-semibold text-[var(--foreground)]"
        >
          Provider Information
        </h3>

        <p className="text-xs text-[var(--foreground-secondary)]">
          External provider reference associated with this delivery.
        </p>
      </div>

      {/* Provider Reference */}

      <div className="mt-4 space-y-2">
        <span className="text-xs font-medium text-[var(--foreground-secondary)]">
          Provider reference
        </span>

        {hasProviderReference ? (
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <code
              className={cn(
                'min-w-0 break-all rounded-lg',
                'bg-[var(--background-subtle)] px-3 py-2',
                'text-sm text-[var(--foreground)]',
              )}
            >
              {normalizedReference}
            </code>

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleCopyReference}
            >
              Copy reference
            </Button>
          </div>
        ) : (
          <p className="rounded-lg bg-[var(--background-subtle)] px-3 py-3 text-sm text-[var(--foreground-secondary)]">
            No provider reference recorded for this delivery.
          </p>
        )}
      </div>
    </section>
  );
}

export default NotificationDeliveryProviderPanel;
