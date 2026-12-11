import { socialLinks } from "../content/links";
import ExternalLink from "./ExternalLink";
import { EnvelopeIcon, GitHubIcon, LinkedInIcon } from "./icons";

const items = [
  { href: socialLinks.linkedin, label: "LinkedIn profile", Icon: LinkedInIcon, className: "topLI" },
  { href: socialLinks.github, label: "GitHub profile", Icon: GitHubIcon, className: "topGH" },
  { href: socialLinks.email, label: "Send me an email", Icon: EnvelopeIcon, className: "topEM" },
];

/** LinkedIn / GitHub / email icon links for the header. */
export default function SocialLinks() {
  return (
    <>
      {items.map(({ href, label, Icon, className }, index) => (
        <div key={href} className={index === 0 ? "ml-auto mx-3" : "mx-3"}>
          <ExternalLink href={href} aria-label={label}>
            <Icon size={40} className={className} />
          </ExternalLink>
        </div>
      ))}
    </>
  );
}
