import { aboutItems } from "../../content/about";
import "./About.css";

/** Emoji are served as images so they look the same on every platform. */
const emojiUrl = (emoji: string) => `https://emojicdn.elk.sh/${emoji}`;

export default function About() {
  return (
    <section className="band band--about py-5 mb-2" id="about">
      <h2 className="text-white mb-4 text-center">ABOUT ME</h2>

      <ul className="about__list text-white px-4 mx-auto mt-2 w-75">
        {aboutItems.map(({ emoji, text }) => (
          <li key={emoji} className="mb-3">
            <img className="about__emoji" src={emojiUrl(emoji)} alt="" /> {text}
          </li>
        ))}
      </ul>
    </section>
  );
}
