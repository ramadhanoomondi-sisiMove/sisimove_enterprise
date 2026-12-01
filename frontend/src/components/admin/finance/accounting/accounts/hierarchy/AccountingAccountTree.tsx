import type { AccountingAccountTreeItem } from './AccountingAccountTreeNode';
import { AccountingAccountTreeNode } from './AccountingAccountTreeNode';

export interface AccountingAccountTreeProps {
  readonly rootNodes: readonly AccountingAccountTreeItem[];
}

export function AccountingAccountTree({
  rootNodes,
}: AccountingAccountTreeProps) {
  if (rootNodes.length === 0) {
    return (
      <div className="rounded-[var(--radius-lg)] border border-dashed border-[var(--border)] bg-[var(--surface)] px-5 py-10 text-center">
        <p className="font-medium text-[var(--foreground)]">
          No hierarchy available
        </p>
        <p className="mt-1 text-sm text-[var(--foreground-secondary)]">
          There are no root account nodes to display.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-3 sm:p-4">
      <ul className="min-w-[560px] space-y-1">
        {rootNodes.map((node) => (
          <AccountingAccountTreeNode
            key={node.account.publicId}
            node={node}
          />
        ))}
      </ul>
    </div>
  );
}