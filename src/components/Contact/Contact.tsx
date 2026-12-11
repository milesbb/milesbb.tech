import { socialLinks } from "../../content/links";
import { copyrightYear } from "../../content/site";
import ExternalLink from "../ExternalLink";
import { EnvelopeIcon, GitHubIcon, LinkedInIcon } from "../icons";
import "./Contact.css";

const links = [
  { href: socialLinks.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
  { href: socialLinks.github, label: "GitHub", Icon: GitHubIcon },
  { href: socialLinks.email, label: "Email", Icon: EnvelopeIcon },
];

export default function Contact() {
  return (
    <footer className="contact">
      <h2 id="contact">Get in touch</h2>
      <p className="contact__aside hand">always happy to talk shop</p>
      <ul className="contact__links">
        {links.map(({ href, label, Icon }) => (
          <li key={label}>
            <ExternalLink className="contact__link" href={href}>
              <Icon size={20} fill="currentColor" />
              {label}
            </ExternalLink>
          </li>
        ))}
      </ul>
      <p className="contact__copyright">© {copyrightYear} Miles Bailey-Braendgaard</p>
    </footer>
  );
}
