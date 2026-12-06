'use client';

import { cn } from '@/foundation/utils/cn';

export type RecoveryInlineAlertTone =
  | 'info'
  | 'success'
  | 'warning'
  | 'danger';

interface RecoveryInlineAlertProps {
  title: string;
  description?: string;
  tone?: RecoveryInlineAlertTone;
  className?: string;
}

const TONE_STYLES: Record<RecoveryInlineAlertTone, string> = {
  info: 'border-border bg-background-subtle text-foreground',
  success: 'border-success/30 bg-success-soft text-foreground',
  warning: 'border-warning/30 bg-warning-soft text-foreground',
  danger: 'border-danger/30 bg-danger-soft text-foreground',
};

export function RecoveryInlineAlert({
  title,
  description,
  tone = 'info',
  className,
}: RecoveryInlineAlertProps) {
  return (
    <div
      role={tone === 'danger' ? 'alert' : 'status'}
      className={cn(
        'rounded-lg border p-3',
        TONE_STYLES[tone],
        className,
      )}
    >
      <p className="text-sm font-semibold">
        {title}
      </p>

      {description && (
        <p className="mt-1 text-sm opacity-90">
          {description}
        </p>
      )}
    </div>
  );
}