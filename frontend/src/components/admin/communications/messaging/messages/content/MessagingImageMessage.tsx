
import Image from 'next/image';

import { cn } from '@/foundation/utils/cn';

// =============================================================================
// Types
// =============================================================================

export interface MessagingImageMessageProps {
  readonly assetPublicId?: string;
  readonly content?: string;
  readonly imageUrl?: string;
  readonly alt?: string;
  readonly className?: string;
}

// =============================================================================
// Messaging Image Message
// =============================================================================

export function MessagingImageMessage({
  assetPublicId,
  content,
  imageUrl,
  alt,
  className,
}: MessagingImageMessageProps) {
  const normalizedContent = content?.trim();
  const normalizedAssetPublicId = assetPublicId?.trim();
  const normalizedImageUrl = imageUrl?.trim();

  return (
    <div className={cn('space-y-3', className)}>
      {normalizedImageUrl ? (
        <div className="relative w-fit max-w-full overflow-hidden rounded-lg border border-[var(--border)]">
          <Image
            src={normalizedImageUrl}
            alt={alt?.trim() || 'Messaging image attachment'}
            width={640}
            height={480}
            unoptimized
            className="h-auto max-h-[480px] w-auto max-w-full object-contain"
          />
        </div>
      ) : (
        <div
          className="flex min-h-32 items-center justify-center rounded-lg border border-dashed border-[var(--border)] bg-[var(--background-subtle)] px-4 py-8 text-center"
          role="status"
        >
          <p className="text-sm text-[var(--foreground-muted)]">
            Image preview is unavailable.
          </p>
        </div>
      )}

      {normalizedContent && (
        <p className="whitespace-pre-wrap break-words text-sm leading-relaxed text-[var(--foreground)]">
          {normalizedContent}
        </p>
      )}

      {normalizedAssetPublicId && (
        <p className="break-all font-mono text-xs text-[var(--foreground-muted)]">
          Asset reference: {normalizedAssetPublicId}
        </p>
      )}
    </div>
  );
}

export default MessagingImageMessage;
