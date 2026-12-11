import { copyrightYear } from "../../content/about";
import AnimateOnScroll from "../AnimateOnScroll";
import { CopyrightIcon } from "../icons";
import SocialLinks from "../SocialLinks";
import "./Contact.css";

export default function Contact() {
  return (
    <footer className="band band--contact py-5 mt-5">
      <AnimateOnScroll initiallyVisible delay={800} animation="animate__wobble">
        <h2 id="contact" className="text-white">
          GET IN TOUCH
        </h2>
      </AnimateOnScroll>
      <div className="d-flex flex-column">
        <div className="d-flex w-100 mt-5">
          <div className="mx-auto d-flex">
            <SocialLinks variant="bottom" />
          </div>
        </div>
        <div className="text-white mt-5">
          <CopyrightIcon fill="currentColor" /> {copyrightYear} Miles Bailey-Braendgaard
        </div>
      </div>
    </footer>
  );
}
