
import {
  Badge,
  type BadgeVariant,
} from '@/components/ui';

// -----------------------------------------------------------------------------
// sisiMove Admin — Settlement Allocation Type Badge
// -----------------------------------------------------------------------------
//
// The allocation type remains a string because the generated allocation
// model does not currently expose a dedicated allocation-type enum.
// -----------------------------------------------------------------------------

export interface SettlementAllocationTypeBadgeProps {
  readonly type: string;
  readonly size?: 'sm' | 'md';
  readonly variant?: BadgeVariant;
}

function formatAllocationType(type: string): string {
  return type
    .trim()
    .replace(/[_-]+/g, ' ')
    .toLowerCase()
    .replace(/\b\w/g, (character) => character.toUpperCase());
}

export function SettlementAllocationTypeBadge({
  type,
  size = 'sm',
  variant = 'outline',
}: SettlementAllocationTypeBadgeProps) {
  return (
    <Badge
      variant={variant}
      size={size}
    >
      {formatAllocationType(type)}
    </Badge>
  );
}
