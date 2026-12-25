import type { ReactNode } from "react";

type Props = {
  confirmed: boolean;
  note?: string;
  children: ReactNode;
  /** Show unconfirmed text with a marker, for reviewing. Visitors never see it. */
  markers?: boolean;
};

/** Hides a fact until the practice has confirmed it. */
export function Unconfirmed({ confirmed, note, children, markers = false }: Props) {
  if (confirmed) {
    return <>{children}</>;
  } else if (markers) {
    return (
      <span
        className="unconfirmed"
        title={note ? `To be confirmed: ${note}` : "To be confirmed by Veloline MD"}
      >
        {children}
        <span className="unconfirmed-tag" aria-hidden="true">
          confirm
        </span>
        <span className="sr-only"> (to be confirmed)</span>
      </span>
    );
  } else {
    return null;
  }
}
