
'use client';

import { JourneyOperationConfirmation } from '../JourneyOperationConfirmation';

export interface JourneyPublishDialogProps {
  readonly open: boolean;
  readonly onPublish: () => void;
  readonly onClose: () => void;
  readonly isPublishing?: boolean;
  readonly description?: string;
}

export function JourneyPublishDialog({
  open,
  onPublish,
  onClose,
  isPublishing = false,
  description = 'Are you sure you want to publish this journey?',
}: JourneyPublishDialogProps) {
  return (
    <JourneyOperationConfirmation
      open={open}
      title="Publish journey?"
      description={description}
      confirmLabel="Publish journey"
      cancelLabel="Keep as draft"
      isLoading={isPublishing}
      onConfirm={onPublish}
      onCancel={onClose}
    />
  );
}
