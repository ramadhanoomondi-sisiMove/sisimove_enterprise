import { cn } from '@/foundation/utils/cn';

export interface OtpChallengePublicIdProps {
  readonly publicId: string;
  readonly className?: string;
}

export function OtpChallengePublicId({
  publicId,
  className,
}: OtpChallengePublicIdProps) {
  return (
    <code
      className={cn(
        'inline-block max-w-full truncate',
        'rounded-[var(--radius-sm)]',
        'bg-[var(--background-muted)]',
        'px-2 py-1',
        'font-mono text-xs',
        'text-[var(--foreground-secondary)]',
        className,
      )}
      title={publicId}
    >
      {publicId}
    </code>
  );
}