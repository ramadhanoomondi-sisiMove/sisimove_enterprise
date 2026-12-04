'use client';

import { Input } from '@/components/ui';

export interface DeviceSearchProps {
  readonly value: string;
  readonly onChange: (value: string) => void;
  readonly disabled?: boolean;
}

export function DeviceSearch({
  value,
  onChange,
  disabled = false,
}: DeviceSearchProps) {
  return (
    <div className="w-full">
      <Input
        id="device-directory-search"
        type="search"
        aria-label="Search devices"
        placeholder="Search by device name, ID, browser, platform..."
        value={value}
        onChange={(event) => onChange(event.target.value)}
        disabled={disabled}
        leadingContent={
          <svg
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            className="h-4 w-4"
            aria-hidden="true"
          >
            <circle cx="8.75" cy="8.75" r="5.75" />
            <path
              d="m13 13 4 4"
              strokeLinecap="round"
            />
          </svg>
        }
      />
    </div>
  );
}