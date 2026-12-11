import SocialLinks from "../SocialLinks";
import "./TopLinks.css";

export default function TopLinks() {
  return (
    <nav className="top-links d-flex p-3 position-absolute" aria-label="Social links">
      <SocialLinks variant="top" firstItemClassName="ml-auto" />
    </nav>
  );
}
