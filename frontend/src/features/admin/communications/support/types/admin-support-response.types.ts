
// -----------------------------------------------------------------------------
// sisiMove — Admin Support API Response Types
// -----------------------------------------------------------------------------
//
// Contracts for Support Case responses returned by the backend.
//
// Dates are represented as ISO strings over HTTP.
// -----------------------------------------------------------------------------

export type AdminSupportApiDate = string | Date;

export interface AdminSupportParticipantResponse {
  readonly publicId: string;
  readonly memberPublicId: string;
  readonly role: string;
  readonly joinedAt: AdminSupportApiDate;
  readonly leftAt?: AdminSupportApiDate | null;
  readonly isActive: boolean;
  readonly hasLeft: boolean;
  readonly createdAt: AdminSupportApiDate;
  readonly updatedAt: AdminSupportApiDate;
}

export interface AdminSupportMessageResponse {
  readonly publicId: string;
  readonly senderPublicId: string;
  readonly type: string;
  readonly content?: string | null;
  readonly assetId?: string | null;
  readonly sentAt: AdminSupportApiDate;
  readonly editedAt?: AdminSupportApiDate | null;
  readonly deletedAt?: AdminSupportApiDate | null;
  readonly isEdited: boolean;
  readonly isDeleted: boolean;
  readonly createdAt: AdminSupportApiDate;
  readonly updatedAt: AdminSupportApiDate;
}

export interface AdminSupportNoteResponse {
  readonly publicId: string;
  readonly authorPublicId: string;
  readonly content: string;
  readonly createdAt: AdminSupportApiDate;
  readonly updatedAt: AdminSupportApiDate;
}

export interface AdminSupportEvidenceResponse {
  readonly publicId: string;
  readonly submittedByPublicId: string;
  readonly assetId: string;
  readonly description?: string | null;
  readonly createdAt: AdminSupportApiDate;
}

export interface AdminSupportResolutionResponse {
  readonly publicId: string;
  readonly type: string;
  readonly summary: string;
  readonly resolvedByPublicId: string;
  readonly resolvedAt: AdminSupportApiDate;
  readonly createdAt: AdminSupportApiDate;
  readonly updatedAt: AdminSupportApiDate;
}

export interface AdminSupportCaseResponse {
  readonly publicId: string;
  readonly requesterPublicId: string;

  readonly status: string;
  readonly priority: string;
  readonly category: string;

  readonly subject: string;
  readonly description?: string | null;

  readonly referenceType?: string | null;
  readonly referencePublicId?: string | null;

  readonly assignedToPublicId?: string | null;
  readonly isAssigned: boolean;

  readonly openedAt: AdminSupportApiDate;
  readonly resolvedAt?: AdminSupportApiDate | null;
  readonly closedAt?: AdminSupportApiDate | null;
  readonly cancelledAt?: AdminSupportApiDate | null;

  readonly isResolved: boolean;
  readonly isClosed: boolean;
  readonly isCancelled: boolean;
  readonly isOpen: boolean;

  readonly version: number;

  readonly participantCount: number;
  readonly hasParticipants: boolean;
  readonly participants: readonly AdminSupportParticipantResponse[];

  readonly messageCount: number;
  readonly hasMessages: boolean;
  readonly messages: readonly AdminSupportMessageResponse[];

  readonly noteCount: number;
  readonly hasNotes: boolean;
  readonly notes: readonly AdminSupportNoteResponse[];

  readonly evidenceCount: number;
  readonly hasEvidence: boolean;
  readonly evidence: readonly AdminSupportEvidenceResponse[];

  readonly hasResolution: boolean;
  readonly resolution?: AdminSupportResolutionResponse | null;
}
