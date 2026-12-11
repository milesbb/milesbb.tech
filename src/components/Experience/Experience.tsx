import { Fragment } from "react";

import { education, experience, type TimelineEntry } from "../../content/experience";
import { cv } from "../../content/links";
import AnimateOnScroll from "../AnimateOnScroll";
import "./Experience.css";
import TimelineItem from "./TimelineItem";

interface TimelineProps {
  entries: TimelineEntry[];
  /** Draw a rule after the final entry as well as between entries. */
  trailingRule?: boolean;
}

function Timeline({ entries, trailingRule = false }: TimelineProps) {
  return (
    <div className="container mt-5">
      {entries.map((entry, index) => (
        <Fragment key={entry.id}>
          <TimelineItem entry={entry} />
          {(trailingRule || index < entries.length - 1) && <hr />}
        </Fragment>
      ))}
    </div>
  );
}

export default function Experience() {
  return (
    <div className="mt-5">
      <section aria-labelledby="experience-heading">
        <div className="band band--experience mt-5 p-3 text-white">
          <h2 id="experience-heading">Awards and Experiences</h2>
        </div>
        <Timeline entries={experience} />
      </section>

      <section aria-labelledby="education-heading">
        <div className="band band--education mt-5 p-3 text-white">
          <h2 id="education-heading">Education</h2>
        </div>
        <Timeline entries={education} trailingRule />
      </section>

      <div className="mt-5 mb-4 w-75 mx-auto">
        <AnimateOnScroll animation="animate__fadeInLeftBig">
          <h4 className="my-5">
            For more information on my experiences or education then check out my CV!
          </h4>
        </AnimateOnScroll>
        <a href={cv.url} download={cv.downloadName} className="btn btn-dark btn-cta mx-auto mb-2">
          RESUME
        </a>
      </div>
    </div>
  );
}
