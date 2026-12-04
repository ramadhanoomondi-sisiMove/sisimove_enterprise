import { cn } from '@/foundation/utils/cn';

export interface OtpChallengeIdentityReferenceProps {
  readonly identityPublicId: string;
  readonly className?: string;
}

export function OtpChallengeIdentityReference({
  identityPublicId,
  className,
}: OtpChallengeIdentityReferenceProps) {
  return (
    <code
      className={cn(
        'inline-block max-w-full truncate',
        'font-mono text-xs',
        'text-[var(--foreground-secondary)]',
        className,
      )}
      title={identityPublicId}
    >
      {identityPublicId}
    </code>
  );
}