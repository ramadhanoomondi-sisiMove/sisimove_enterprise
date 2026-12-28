
/**
 * -----------------------------------------------------------------------------
 * sisiMove — Provider Journey Not Found
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 * - Present a clear message when a Journey cannot be found.
 * - Provide navigation back to the provider's Journey list.
 *
 * Architecture:
 * - Server Component.
 * - Does not fetch Journey data.
 * - Does not infer whether a Journey was deleted, expired or inaccessible.
 *
 * -----------------------------------------------------------------------------
 */

import Link from 'next/link';

import {
  ArrowLeft,
  MapPinOff,
} from 'lucide-react';

import {
  AUTHENTICATED_ROUTES,
} from '@/foundation/routing/authenticated-routes';

export default function ProviderJourneyNotFound() {
  return (
    <main className="flex min-h-[50vh] w-full items-center justify-center px-4 py-12">
      <section className="w-full max-w-lg rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] p-6 text-center shadow-sm sm:p-8">
        <div className="mx-auto mb-5 flex size-12 items-center justify-center rounded-full bg-[var(--surface-muted)] text-[var(--foreground-muted)]">
          <MapPinOff size={24} aria-hidden="true" />
        </div>

        <p className="text-sm font-medium text-[var(--foreground-muted)]">
          Journey unavailable
        </p>

        <h1 className="mt-2 text-2xl font-semibold text-[var(--foreground)]">
          Journey not found
        </h1>

        <p className="mt-3 text-sm leading-6 text-[var(--foreground-secondary)]">
          We could not find the Journey you requested.
          It may no longer be available, or you may not have
          access to it.
        </p>

        <Link
          href={AUTHENTICATED_ROUTES.MY_JOURNEYS}
          className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[var(--brand)] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] focus-visible:ring-offset-2"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          Back to My Journeys
        </Link>
      </section>
    </main>
  );
}
