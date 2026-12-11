import { timeline, timelineStatus } from "../../content/site";
import "./Experience.css";

/** "Where I've landed": experience and education as an arrivals-style board. */
export default function Experience() {
  return (
    <section className="experience" aria-labelledby="experience-heading">
      <div className="section">
        <div className="experience__header">
          <h2 id="experience-heading" className="section__title">
            Where I've landed
          </h2>
          <p>experience and education, most recent first</p>
        </div>
        <ol className="experience__list">
          {timeline.map((entry) => (
            <li className="experience__row" key={entry.title}>
              <p className="experience__when">{entry.when}</p>
              <p className="experience__code">{entry.code}</p>
              <div className="experience__body">
                <h3>{entry.title}</h3>
                <p>{entry.text}</p>
                {entry.note && <p className="experience__note hand">↳ {entry.note}</p>}
              </div>
              <p
                className={
                  entry.current
                    ? "experience__status experience__status--current"
                    : "experience__status"
                }
              >
                ● {entry.current ? timelineStatus.current : timelineStatus.past}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
