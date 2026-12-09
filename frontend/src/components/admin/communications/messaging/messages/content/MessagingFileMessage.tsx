
import { cn } from '@/foundation/utils/cn';

export interface MessagingFileMessageProps {
  readonly assetPublicId?: string;
  readonly content?: string;
  readonly fileName?: string;
  readonly mimeType?: string;
  readonly sizeLabel?: string;
  readonly downloadUrl?: string;
  readonly className?: string;
}

export function MessagingFileMessage({
  assetPublicId,
  content,
  fileName,
  mimeType,
  sizeLabel,
  downloadUrl,
  className,
}: MessagingFileMessageProps) {
  const normalizedAssetPublicId = assetPublicId?.trim();
  const normalizedContent = content?.trim();
  const normalizedFileName = fileName?.trim();
  const normalizedMimeType = mimeType?.trim();
  const normalizedSizeLabel = sizeLabel?.trim();
  const normalizedDownloadUrl = downloadUrl?.trim();

  const displayName = normalizedFileName || 'File attachment';

  return (
    <div className={cn('space-y-3', className)}>
      <div className="flex items-start gap-3 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[var(--surface-muted)] text-[var(--foreground)]">
          <span aria-hidden="true" className="text-lg">
            📎
          </span>
        </div>

        <div className="min-w-0 flex-1 space-y-1">
          <p className="break-words text-sm font-medium text-[var(--foreground)]">
            {displayName}
          </p>

          {(normalizedMimeType || normalizedSizeLabel) && (
            <p className="text-xs text-[var(--muted-foreground)]">
              {[normalizedMimeType, normalizedSizeLabel]
                .filter(Boolean)
                .join(' · ')}
            </p>
          )}

          {normalizedDownloadUrl ? (
            <a
              href={normalizedDownloadUrl}
              download
              className="inline-flex text-sm font-medium text-[var(--primary)] underline-offset-4 hover:underline"
            >
              Download file
            </a>
          ) : (
            <p className="text-xs text-[var(--muted-foreground)]">
              Download link unavailable.
            </p>
          )}
        </div>
      </div>

      {normalizedContent && (
        <p className="whitespace-pre-wrap break-words text-sm leading-relaxed text-[var(--foreground)]">
          {normalizedContent}
        </p>
      )}

      {normalizedAssetPublicId && (
        <p className="break-all font-mono text-xs text-[var(--muted-foreground)]">
          Asset reference: {normalizedAssetPublicId}
        </p>
      )}
    </div>
  );
}

export default MessagingFileMessage;
