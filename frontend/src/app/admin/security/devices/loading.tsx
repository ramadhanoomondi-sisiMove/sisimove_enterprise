
import {
  DevicePageContainer,
} from '@/components/admin/security/devices/layout';

export default function AdminDevicesLoading() {
  return (
    <DevicePageContainer className="py-6">
      <div
        className="space-y-6 animate-pulse"
        aria-busy="true"
        aria-label="Loading device management"
      >
        {/* Page header */}
        <div className="space-y-2">
          <div className="h-7 w-64 rounded-md bg-[var(--background-muted)]" />
          <div className="h-4 w-full max-w-2xl rounded bg-[var(--background-muted)]" />
        </div>

        {/* Overview metrics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--surface)] p-5"
            >
              <div className="h-4 w-28 rounded bg-[var(--background-muted)]" />
              <div className="mt-4 h-8 w-20 rounded bg-[var(--background-muted)]" />
              <div className="mt-3 h-3 w-36 rounded bg-[var(--background-muted)]" />
            </div>
          ))}
        </div>

        {/* Overview content */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {Array.from({ length: 2 }).map((_, index) => (
            <div
              key={index}
              className="rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--surface)] p-5"
            >
              <div className="h-5 w-40 rounded bg-[var(--background-muted)]" />
              <div className="mt-5 h-40 rounded-md bg-[var(--background-muted)]" />
            </div>
          ))}
        </div>

        {/* Device directory */}
        <div className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--surface)]">
          <div className="space-y-3 border-b border-[var(--border-subtle)] p-5">
            <div className="h-5 w-44 rounded bg-[var(--background-muted)]" />
            <div className="h-4 w-72 rounded bg-[var(--background-muted)]" />
          </div>

          {/* Toolbar */}
          <div className="flex flex-wrap gap-3 border-b border-[var(--border-subtle)] p-4">
            <div className="h-10 min-w-48 flex-1 rounded-md bg-[var(--background-muted)]" />
            <div className="h-10 w-32 rounded-md bg-[var(--background-muted)]" />
            <div className="h-10 w-32 rounded-md bg-[var(--background-muted)]" />
            <div className="h-10 w-32 rounded-md bg-[var(--background-muted)]" />
          </div>

          {/* Table header */}
          <div className="hidden grid-cols-6 gap-4 border-b border-[var(--border-subtle)] px-5 py-3 md:grid">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="h-3 w-20 rounded bg-[var(--background-muted)]"
              />
            ))}
          </div>

          {/* Table rows */}
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className="grid grid-cols-1 gap-4 border-b border-[var(--border-subtle)] px-5 py-4 last:border-0 md:grid-cols-6"
            >
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 shrink-0 rounded-md bg-[var(--background-muted)]" />
                <div className="min-w-0 flex-1 space-y-2">
                  <div className="h-4 w-28 rounded bg-[var(--background-muted)]" />
                  <div className="h-3 w-36 rounded bg-[var(--background-muted)]" />
                </div>
              </div>

              {Array.from({ length: 5 }).map((_, cellIndex) => (
                <div
                  key={cellIndex}
                  className="hidden items-center md:flex"
                >
                  <div className="h-4 w-24 rounded bg-[var(--background-muted)]" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </DevicePageContainer>
  );
}
