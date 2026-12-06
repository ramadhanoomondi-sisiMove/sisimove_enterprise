
interface IdentityEmailProps {
  readonly email: string;
  readonly linked?: boolean;
}

export function IdentityEmail({
  email,
  linked = false,
}: IdentityEmailProps) {
  if (!linked) {
    return (
      <span className="break-all text-sm text-[var(--foreground)]">
        {email}
      </span>
    );
  }

  return (
    <a
      href={`mailto:${email}`}
      className="break-all text-sm text-[var(--brand)] hover:underline"
    >
      {email}
    </a>
  );
}
