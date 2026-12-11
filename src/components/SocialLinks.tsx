import { socialLinks } from "../content/links";
import { EnvelopeIcon, GitHubIcon, LinkedInIcon } from "./icons";

interface SocialLinksProps {
  /** Class-name prefix selecting the colour set: "top" (header) or "bottom" (footer). */
  variant: "top" | "bottom";
  /** Extra classes for the first item, used by the header to push the group right. */
  firstItemClassName?: string;
}

/** LinkedIn / GitHub / email icon links, shared by the header and the footer. */
export default function SocialLinks({ variant, firstItemClassName }: SocialLinksProps) {
  const items = [
    { href: socialLinks.linkedin, label: "LinkedIn profile", Icon: LinkedInIcon, suffix: "LI" },
    { href: socialLinks.github, label: "GitHub profile", Icon: GitHubIcon, suffix: "GH" },
    { href: socialLinks.email, label: "Send me an email", Icon: EnvelopeIcon, suffix: "EM" },
  ];

  return (
    <>
      {items.map(({ href, label, Icon, suffix }, index) => (
        <div
          key={href}
          className={[index === 0 && firstItemClassName, "mx-3"].filter(Boolean).join(" ")}
        >
          <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
            <Icon size={40} className={`${variant}${suffix}`} />
          </a>
        </div>
      ))}
    </>
  );
}
