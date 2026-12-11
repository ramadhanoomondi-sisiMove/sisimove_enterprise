
'use client';

import { Button, Card } from '@/components/ui';

interface AdminNotificationsErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function AdminNotificationsError({
  error,
  reset,
}: AdminNotificationsErrorProps) {
  return (
    <Card
      padding="lg"
      variant="default"
      className="flex flex-col gap-4"
      role="alert"
    >
      <div className="space-y-2">
        <h2 className="text-lg font-semibold text-[var(--foreground)]">
          Notifications encountered an error
        </h2>

        <p className="text-sm text-[var(--foreground-muted)]">
          The Notifications Control Center could not be displayed.
          You can try loading this section again.
        </p>

        {error.message ? (
          <p className="break-words text-xs text-[var(--foreground-muted)]">
            {error.message}
          </p>
        ) : null}

        {error.digest ? (
          <p className="text-xs text-[var(--foreground-muted)]">
            Reference: {error.digest}
          </p>
        ) : null}
      </div>

      <div>
        <Button
          type="button"
          variant="outline"
          onClick={reset}
        >
          Try again
        </Button>
      </div>
    </Card>
  );
}
