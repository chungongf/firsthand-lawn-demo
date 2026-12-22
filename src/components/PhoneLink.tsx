import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/site";

export function PhoneLink({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <a href={PHONE_TEL} className={className}>
      {children ?? PHONE_DISPLAY}
    </a>
  );
}
