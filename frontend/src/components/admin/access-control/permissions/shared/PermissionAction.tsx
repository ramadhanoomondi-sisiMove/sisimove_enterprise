
import {
  PermissionValue,
} from './PermissionValue';

export interface PermissionActionProps {
  action: string;
}

export function PermissionAction({
  action,
}: PermissionActionProps) {
  return (
    <PermissionValue
      value={action}
      label="Permission action"
      className="uppercase tracking-wide"
    />
  );
}
