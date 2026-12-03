'use client';

import { Input } from '@/components/ui';

export interface SessionSearchProps {
  readonly value: string;
  readonly onChange: (value: string) => void;
  readonly disabled?: boolean;
}

export function SessionSearch({
  value,
  onChange,
  disabled = false,
}: SessionSearchProps) {
  return (
    <Input
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder="Search session, identity, device, IP address…"
      disabled={disabled}
      aria-label="Search sessions"
    />
  );
}