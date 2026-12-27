
'use client';

import type { ProviderJourneyLifecycle } from '../../models/provider-journey-lifecycle.model';
import type { ProviderJourneyCapabilities } from '../../models/provider-journey-capabilities.model';

import { JourneyLifecycleTimeline } from './JourneyLifecycleTimeline';
import { JourneyPublishAction } from './JourneyPublishAction';
import { JourneyCancelAction } from './JourneyCancelAction';
import { JourneyStartAction } from './JourneyStartAction';
import { JourneyCompleteAction } from './JourneyCompleteAction';

export interface JourneyLifecyclePanelProps {
  readonly lifecycle: ProviderJourneyLifecycle | null | undefined;
  readonly capabilities: ProviderJourneyCapabilities;

  readonly onPublish: () => void;
  readonly onCancel: () => void;
  readonly onStart: () => void;
  readonly onRequestCompletion: () => void;
  readonly onComplete: () => void;

  readonly isPublishing?: boolean;
  readonly isCancelling?: boolean;
  readonly isStarting?: boolean;
  readonly isRequestingCompletion?: boolean;
  readonly isCompleting?: boolean;

  readonly disabled?: boolean;
  readonly className?: string;
}

export function JourneyLifecyclePanel({
  lifecycle,
  capabilities,
  onPublish,
  onCancel,
  onStart,
  onRequestCompletion,
  onComplete,
  isPublishing = false,
  isCancelling = false,
  isStarting = false,
  isRequestingCompletion = false,
  isCompleting = false,
  disabled = false,
  className = '',
}: JourneyLifecyclePanelProps) {
  return (
    <section
      aria-labelledby="journey-lifecycle-heading"
      className={[
        'space-y-6 rounded-lg border border-border',
        'bg-card p-4 sm:p-6',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <header>
        <h2
          id="journey-lifecycle-heading"
          className="text-base font-semibold text-foreground"
        >
          Journey lifecycle
        </h2>

        <p className="mt-1 text-sm text-muted-foreground">
          View recorded lifecycle milestones and available actions.
        </p>
      </header>

      <div
        className="flex flex-wrap items-center gap-2"
        aria-label="Journey lifecycle actions"
      >
        {capabilities.canPublish && (
          <JourneyPublishAction
            canPublish={capabilities.canPublish}
            isPublishing={isPublishing}
            onPublish={onPublish}
            disabled={disabled}
          />
        )}

        {capabilities.canStart && (
          <JourneyStartAction
            canStart={capabilities.canStart}
            isStarting={isStarting}
            onStart={onStart}
            disabled={disabled}
          />
        )}

        {(capabilities.canRequestCompletion ||
          capabilities.canComplete) && (
          <JourneyCompleteAction
            canRequestCompletion={capabilities.canRequestCompletion}
            canComplete={capabilities.canComplete}
            isRequestingCompletion={isRequestingCompletion}
            isCompleting={isCompleting}
            onRequestCompletion={onRequestCompletion}
            onComplete={onComplete}
            disabled={disabled}
          />
        )}

        {capabilities.canCancel && (
          <JourneyCancelAction
            canCancel={capabilities.canCancel}
            isCancelling={isCancelling}
            onCancel={onCancel}
            disabled={disabled}
          />
        )}
      </div>

      <div className="border-t border-border pt-5">
        <h3 className="mb-4 text-sm font-semibold text-foreground">
          Lifecycle history
        </h3>

        <JourneyLifecycleTimeline lifecycle={lifecycle} />
      </div>
    </section>
  );
}