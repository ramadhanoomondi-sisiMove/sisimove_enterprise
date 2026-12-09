import { Badge } from '@/components/ui';

import { cn } from '@/foundation/utils/cn';

export interface MessagingCapabilityIndicatorProps {
  label: string;
  available: boolean;
  unavailableReason?: string | null;
  showReason?: boolean;
  className?: string;
}

export function MessagingCapabilityIndicator({
  label,
  available,
  unavailableReason,
  showReason = false,
  className,
}: MessagingCapabilityIndicatorProps) {
  const reason = unavailableReason?.trim();

  return (
    <div className={cn('flex min-w-0 flex-col gap-1', className)}>
      <Badge
        variant={available ? 'success' : 'default'}
        size="sm"
        leadingContent={
          <span
            aria-hidden="true"
            className={cn(
              'h-1.5 w-1.5 rounded-full',
              available
                ? 'bg-[var(--success)]'
                : 'bg-[var(--foreground-subtle)]',
            )}
          />
        }
      >
        {label}
      </Badge>

      {!available && showReason && reason && (
        <p className="text-xs text-[var(--foreground-muted)]">
          {reason}
        </p>
      )}
    </div>
  );
}