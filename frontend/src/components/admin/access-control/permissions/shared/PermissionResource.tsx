
import {
  PermissionValue,
} from './PermissionValue';

export interface PermissionResourceProps {
  resource: string;
}

export function PermissionResource({
  resource,
}: PermissionResourceProps) {
  return (
    <PermissionValue
      value={resource}
      label="Permission resource"
      className="uppercase tracking-wide"
    />
  );
}
