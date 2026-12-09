
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Messaging Message Model
 * -----------------------------------------------------------------------------
 *
 * Frontend representation of the backend Messaging Message response.
 *
 * Field names and meanings must remain aligned with the backend response
 * mapper.
 *
 * -----------------------------------------------------------------------------
 */

import {
  AdminMessagingMessageStatus,
  AdminMessagingMessageType,
} from './admin-messaging-message.enums';

/**
 * Admin Messaging Message response.
 */
export interface AdminMessagingMessage {
  publicId: string;
  conversationPublicId: string;
  senderPublicId: string;

  type: AdminMessagingMessageType;
  status: AdminMessagingMessageStatus;

  content: string;
  assetPublicId?: string;

  isText: boolean;
  isImage: boolean;
  isFile: boolean;
  isSystem: boolean;

  isSent: boolean;
  isEdited: boolean;
  isDeleted: boolean;
  isModerated: boolean;

  isUsable: boolean;

  canBeModified: boolean;
  canBeEdited: boolean;
  canBeDeleted: boolean;
  canBeModerated: boolean;

  hasContent: boolean;
  hasAsset: boolean;

  sentAt: Date;
  editedAt?: Date;
  deletedAt?: Date;
  moderatedAt?: Date;

  createdAt: Date;
  updatedAt: Date;
}
