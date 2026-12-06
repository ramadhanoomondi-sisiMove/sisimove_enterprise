
import { Badge } from '@/components/ui/badge';

interface IdentityRoleBadgeProps {
  readonly rolePublicId: string;
  readonly revoked?: boolean;
}

export function IdentityRoleBadge({
  rolePublicId,
  revoked = false,
}: IdentityRoleBadgeProps) {
  return (
    <Badge
      variant={revoked ? 'default' : 'brand'}
      size="sm"
      title={rolePublicId}
    >
      {revoked ? 'Revoked' : 'Role'}:
      {' '}
      <span className="font-mono">
        {rolePublicId}
      </span>
    </Badge>
  );
}
