
'use client';

import type { HTMLAttributes } from 'react';

import { cn } from '@/foundation/utils/cn';
import {
  JourneyMessageEmptyState,
} from './JourneyMessageEmptyState';
import {
  JourneyMessageList,
  type JourneyMessageGroupData,
} from './JourneyMessageList';
import {
  JourneyMessageThreadSkeleton,
} from './JourneyMessageThreadSkeleton';

export interface JourneyMessageThreadProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  readonly groups: readonly JourneyMessageGroupData[];
  readonly isLoading?: boolean;
  readonly loadingMessageCount?: number;
  readonly emptyTitle?: string;
  readonly emptyDescription?: string;
  readonly showSender?: boolean;
  readonly showStatus?: boolean;
}

export function JourneyMessageThread({
  groups,
  isLoading = false,
  loadingMessageCount = 5,
  emptyTitle,
  emptyDescription,
  showSender = true,
  showStatus = true,
  className,
  ...props
}: JourneyMessageThreadProps) {
  return (
    <div
      {...props}
      className={cn('min-h-0 w-full', className)}
    >
      {isLoading ? (
        <JourneyMessageThreadSkeleton
          messageCount={loadingMessageCount}
        />
      ) : groups.length === 0 ? (
        <JourneyMessageEmptyState
          title={emptyTitle}
          description={emptyDescription}
        />
      ) : (
        <JourneyMessageList
          groups={groups}
          showSender={showSender}
          showStatus={showStatus}
        />
      )}
    </div>
  );
}

export default JourneyMessageThread;
