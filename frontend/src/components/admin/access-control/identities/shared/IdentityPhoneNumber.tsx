
interface IdentityPhoneNumberProps {
  readonly phoneNumber: string;
  readonly linked?: boolean;
}

export function IdentityPhoneNumber({
  phoneNumber,
  linked = false,
}: IdentityPhoneNumberProps) {
  if (!linked) {
    return (
      <span className="text-sm text-[var(--foreground)]">
        {phoneNumber}
      </span>
    );
  }

  return (
    <a
      href={`tel:${phoneNumber}`}
      className="text-sm text-[var(--brand)] hover:underline"
    >
      {phoneNumber}
    </a>
  );
}
