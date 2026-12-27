
'use client';

import { JourneyOperationConfirmation } from '../JourneyOperationConfirmation';

export interface JourneyCancelDialogProps {
  readonly open: boolean;
  readonly onCancelJourney: () => void;
  readonly onClose: () => void;
  readonly isCancelling?: boolean;
  readonly description?: string;
}

export function JourneyCancelDialog({
  open,
  onCancelJourney,
  onClose,
  isCancelling = false,
  description = 'Are you sure you want to cancel this journey? This action may affect existing bookings.',
}: JourneyCancelDialogProps) {
  return (
    <JourneyOperationConfirmation
      open={open}
      title="Cancel journey?"
      description={description}
      confirmLabel="Cancel journey"
      cancelLabel="Keep journey"
      isLoading={isCancelling}
      isDestructive
      onConfirm={onCancelJourney}
      onCancel={onClose}
    />
  );
}