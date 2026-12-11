import type { AnchorHTMLAttributes } from "react";

/** Link that opens in a new tab without leaking `window.opener` to the target. */
export default function ExternalLink(props: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a target="_blank" rel="noopener noreferrer" {...props} />;
}
