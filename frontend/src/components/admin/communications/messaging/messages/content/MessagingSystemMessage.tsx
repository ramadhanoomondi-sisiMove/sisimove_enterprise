
import { cn } from '@/foundation/utils/cn';

export interface MessagingSystemMessageProps {
  readonly content: string;
  readonly className?: string;
}

export function MessagingSystemMessage({
  content,
  className,
}: MessagingSystemMessageProps) {
  const normalizedContent = content.trim();

  return (
    <div
      className={cn('flex justify-center px-4 py-2', className)}
      role="status"
    >
      <p className="max-w-[85%] rounded-full bg-[var(--surface-muted)] px-4 py-2 text-center text-xs leading-relaxed text-[var(--muted-foreground)]">
        {normalizedContent || 'System notification'}
      </p>
    </div>
  );
}

export default MessagingSystemMessage;
