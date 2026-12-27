
import type { ProviderJourneyLifecycle } from '../../models/provider-journey-lifecycle.model';
import { JourneyLifecycleEvent } from './JourneyLifecycleEvent';

export interface JourneyLifecycleTimelineProps {
  readonly lifecycle: ProviderJourneyLifecycle | null | undefined;
}

interface LifecycleMilestone {
  readonly key: string;
  readonly status: ProviderJourneyLifecycle['status'];
  readonly title: string;
  readonly occurredAt: Date;
}

function buildLifecycleMilestones(
  lifecycle: ProviderJourneyLifecycle,
): LifecycleMilestone[] {
  const milestones: LifecycleMilestone[] = [];

  if (lifecycle.publishedAt) {
    milestones.push({
      key: 'published',
      status: 'PUBLISHED',
      title: 'Journey published',
      occurredAt: lifecycle.publishedAt,
    });
  }

  if (lifecycle.startedAt) {
    milestones.push({
      key: 'started',
      status: 'IN_PROGRESS',
      title: 'Journey started',
      occurredAt: lifecycle.startedAt,
    });
  }

  if (lifecycle.completionRequestedAt) {
    milestones.push({
      key: 'completion-requested',
      status: 'COMPLETION_PENDING',
      title: 'Completion requested',
      occurredAt: lifecycle.completionRequestedAt,
    });
  }

  if (lifecycle.completedAt) {
    milestones.push({
      key: 'completed',
      status: 'COMPLETED',
      title: 'Journey completed',
      occurredAt: lifecycle.completedAt,
    });
  }

  if (lifecycle.cancelledAt) {
    milestones.push({
      key: 'cancelled',
      status: 'CANCELLED',
      title: 'Journey cancelled',
      occurredAt: lifecycle.cancelledAt,
    });
  }

  if (lifecycle.expiredAt) {
    milestones.push({
      key: 'expired',
      status: 'EXPIRED',
      title: 'Journey expired',
      occurredAt: lifecycle.expiredAt,
    });
  }

  return milestones
    .map((milestone, index) => ({ milestone, index }))
    .sort((a, b) => {
      const timeDifference =
        a.milestone.occurredAt.getTime() -
        b.milestone.occurredAt.getTime();

      return timeDifference || a.index - b.index;
    })
    .map(({ milestone }) => milestone);
}

export function JourneyLifecycleTimeline({
  lifecycle,
}: JourneyLifecycleTimelineProps) {
  if (!lifecycle) {
    return (
      <p className="text-sm text-muted-foreground">
        Journey lifecycle information is unavailable.
      </p>
    );
  }

  const milestones = buildLifecycleMilestones(lifecycle);

  if (milestones.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">
        No recorded lifecycle milestones yet.
      </p>
    );
  }

  return (
    <ol
      className="space-y-4"
      aria-label="Journey lifecycle timeline"
    >
      {milestones.map((milestone, index) => (
        <li key={milestone.key}>
          <JourneyLifecycleEvent
            status={milestone.status}
            title={milestone.title}
            occurredAt={milestone.occurredAt}
            isLast={index === milestones.length - 1}
          />
        </li>
      ))}
    </ol>
  );
}
