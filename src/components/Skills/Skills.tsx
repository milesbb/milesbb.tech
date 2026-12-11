import { lazy, Suspense, useRef } from "react";

import { skillColumns } from "../../content/about";
import { useInView } from "../../hooks/useInView";
import AnimateOnScroll from "../AnimateOnScroll";
import "./Skills.css";

// three.js is by far the largest dependency, so it is split into its own
// chunk and only fetched once the section is about to scroll into view.
const WolfCanvas = lazy(() => import("./WolfCanvas"));

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldLoadWolf = useInView(sectionRef, { rootMargin: "800px 0px", once: true });

  const placeholder = <div className="wolf-canvas" />;

  return (
    <section className="full-width py-5" ref={sectionRef}>
      <h2 className="my-5">SKILLS</h2>
      <div className="container mt-5">
        <div className="row">
          <div className="col-sm-12 col-md-5">
            {shouldLoadWolf ? (
              <Suspense fallback={placeholder}>
                <WolfCanvas />
              </Suspense>
            ) : (
              placeholder
            )}
          </div>
          <div className="col-sm-12 col-md-7">
            <div>
              <p className="skills__intro">Some tools and languages that I've worked with before</p>
              <AnimateOnScroll initiallyVisible delay={1000} animation="animate__tada">
                <p>P.S. try hovering over my wolf (if you're on mobile try tapping around it)</p>
              </AnimateOnScroll>
              <div className="d-flex">
                {skillColumns.map((column, index) => (
                  <div key={column[0]} className="mx-auto">
                    <ul
                      className={`skills__list text-left skillsText${index === 0 ? " mx-auto" : ""}`}
                    >
                      {column.map((skill) => (
                        <li key={skill}>{skill}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
