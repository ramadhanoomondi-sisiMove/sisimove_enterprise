
import {
  PermissionValue,
} from './PermissionValue';

export interface PermissionCodeProps {
  code: string;
}

export function PermissionCode({
  code,
}: PermissionCodeProps) {
  return (
    <PermissionValue
      value={code}
      label="Permission code"
      className="font-semibold"
    />
  );
}
