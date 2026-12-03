import type {
  AdminSession,
} from '@/features/admin/security/sessions/models/admin-session.model';

import { SessionIdentityPanel } from './SessionIdentityPanel';
import { SessionDevicePanel } from './SessionDevicePanel';
import { SessionLifecyclePanel } from './SessionLifecyclePanel';
import { SessionActivityPanel } from './SessionActivityPanel';
import { SessionContextPanel } from './SessionContextPanel';
import { SessionTokenFamilyPanel } from './SessionTokenFamilyPanel';
import { SessionRevocationPanel } from './SessionRevocationPanel';
import { SessionExpiryPanel } from './SessionExpiryPanel';
import { SessionAuditInformation } from './SessionAuditInformation';

export interface SessionDetailsLayoutProps {
  readonly session: AdminSession;
}

export function SessionDetailsLayout({
  session,
}: SessionDetailsLayoutProps) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <SessionIdentityPanel session={session} />
        <SessionDevicePanel session={session} />
        <SessionLifecyclePanel session={session} />
        <SessionActivityPanel session={session} />
        <SessionContextPanel session={session} />
        <SessionTokenFamilyPanel session={session} />
        <SessionRevocationPanel session={session} />
        <SessionExpiryPanel session={session} />
      </div>

      <SessionAuditInformation session={session} />
    </div>
  );
}