import profile from "../../assets/profile.jpg";
import { cv } from "../../content/links";
import { intro } from "../../content/site";
import "./Intro.css";

/** Photo, one-line pitch and a three-row summary, directly under the hero. */
export default function Intro() {
  return (
    <section id="about" className="section intro" aria-label="About me">
      <div className="intro__photo">
        <img src={profile} alt="Miles Bailey-Braendgaard" width={230} height={230} />
        <p className="intro__photo-note hand" aria-hidden="true">
          ↖ thats me
        </p>
      </div>
      <div className="intro__body">
        <p className="intro__headline">
          {intro.headline.lead} <span className="highlight">{intro.headline.highlight}</span>
        </p>
        <dl className="intro__rows">
          {intro.rows.map((row) => (
            <div className="intro__row" key={row.label}>
              <dt>{row.label}</dt>
              <dd>{row.text}</dd>
            </div>
          ))}
        </dl>
        <p className="intro__aside hand">{intro.offTheClock}</p>
        <a className="button" href={cv.url} download={cv.downloadName}>
          Download my CV ↓
        </a>
      </div>
    </section>
  );
}
