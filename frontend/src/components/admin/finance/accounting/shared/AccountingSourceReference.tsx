
import { AccountingPublicId } from './AccountingPublicId';

export interface AccountingSourceReferenceProps {
  readonly sourceType?: string | null;
  readonly sourcePublicId?: string | null;
  readonly className?: string;
}

export function AccountingSourceReference({
  sourceType,
  sourcePublicId,
  className,
}: AccountingSourceReferenceProps) {
  if (!sourceType && !sourcePublicId) {
    return (
      <span className={className}>
        —
      </span>
    );
  }

  return (
    <div
      className={[
        'flex min-w-0 flex-col gap-1',
        className,
      ].filter(Boolean).join(' ')}
    >
      {sourceType && (
        <span className="text-xs font-medium text-[var(--foreground-secondary)]">
          {sourceType.replaceAll('_', ' ')}
        </span>
      )}

      {sourcePublicId && (
        <AccountingPublicId publicId={sourcePublicId} />
      )}
    </div>
  );
}
