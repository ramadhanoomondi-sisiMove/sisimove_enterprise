
import { SettlementSectionHeader } from '../layout';

// -----------------------------------------------------------------------------
// sisiMove Admin — Settlement Directory Header
// -----------------------------------------------------------------------------

export interface SettlementDirectoryHeaderProps {
  readonly totalItems: number;
  readonly className?: string;
}

export function SettlementDirectoryHeader({
  totalItems,
  className,
}: SettlementDirectoryHeaderProps) {
  return (
    <div className={className}>
      <SettlementSectionHeader
        title="Settlement directory"
        description="Search, filter and review financial settlements."
      />

      <p className="mt-2 text-sm text-[var(--foreground-muted)]">
        {totalItems.toLocaleString()} settlement
        {totalItems === 1 ? '' : 's'} found
      </p>
    </div>
  );
}
