
'use client';

import type {
  AdminDeviceOperation,
} from '@/features/admin/security/devices/models';

import {
  DeviceInlineAlert,
} from '../feedback/DeviceInlineAlert';

export type DeviceOperationFeedbackState =
  | 'success'
  | 'error';

export interface DeviceOperationFeedbackModel {
  readonly state: DeviceOperationFeedbackState;
  readonly operation: AdminDeviceOperation;
  readonly message: string;
}

export interface DeviceOperationFeedbackProps {
  readonly feedback: DeviceOperationFeedbackModel | null;
  readonly onDismiss?: () => void;
}

const OPERATION_LABELS: Record<AdminDeviceOperation, string> = {
  trust: 'Device trust',
  revoke: 'Device revocation',
  recordSeen: 'Device observation',
};

export function DeviceOperationFeedback({
  feedback,
  onDismiss,
}: DeviceOperationFeedbackProps) {
  if (!feedback) {
    return null;
  }

  const isSuccess = feedback.state === 'success';

  const operationLabel =
    OPERATION_LABELS[feedback.operation];

  return (
    <DeviceInlineAlert
      variant={isSuccess ? 'success' : 'danger'}
      title={
        isSuccess
          ? `${operationLabel} successful`
          : `${operationLabel} failed`
      }
      onDismiss={onDismiss}
    >
      {feedback.message}
    </DeviceInlineAlert>
  );
}
