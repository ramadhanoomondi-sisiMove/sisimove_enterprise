
import {
  NotificationPanel,
} from '@/components/notification/notification-panel';

// -----------------------------------------------------------------------------
// sisiMove — Notifications Page
// -----------------------------------------------------------------------------
//
// Authenticated Notification collection page.
//
// Responsibilities:
// - compose the authenticated Notifications surface;
// - provide route-level page structure;
// - delegate notification querying and rendering to NotificationPanel.
//
// Non-responsibilities:
// - authentication;
// - session management;
// - notification fetching;
// - notification mutations;
// - notification lifecycle decisions;
// - notification business logic.
//
// NotificationPanel owns the notification collection query and supplies the
// complete collection to the presentation-only NotificationList component.
//
// Display:
//
// - no compact notification limit;
// - all notifications returned by the backend are displayed;
// - NotificationList provides internal vertical scrolling;
// - no backend pagination or API changes are required.
//
// -----------------------------------------------------------------------------

export default function NotificationsPage() {
  return (
    <main className="page-container py-6 sm:py-8">
      <div className="mx-auto max-w-3xl">
        {/* Page Header */}
        <header className="mb-5">
          <h1 className="text-xl font-semibold tracking-tight text-[var(--foreground)] sm:text-2xl">
            Notifications
          </h1>

          <p className="mt-1 text-sm leading-6 text-[var(--foreground-muted)]">
            Stay up to date with activity related to your sisiMove account.
          </p>
        </header>

        {/* Complete Notification Collection */}
        <NotificationPanel
          unlimited
          showViewAll={false}
        />
      </div>
    </main>
  );
}
