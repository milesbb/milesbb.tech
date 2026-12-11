import type { ReactNode } from "react";

import { skillGroups, spokenLanguages } from "../../content/site";
import "./Skills.css";

function SkillCard({
  name,
  accent,
  wide = false,
  children,
}: {
  name: string;
  accent: string;
  wide?: boolean;
  children: ReactNode;
}) {
  const className = ["skill-card", `skill-card--${accent}`, wide && "skill-card--wide"]
    .filter(Boolean)
    .join(" ");
  return (
    <li className={className}>
      <span className="skill-card__hole" aria-hidden="true" />
      <div>
        <h3>{name}</h3>
        <ul className="skill-card__pills">{children}</ul>
      </div>
    </li>
  );
}

/** "What I've learned along the way": the CV's skill groups plus spoken languages. */
export default function Skills() {
  return (
    <section className="section skills" aria-labelledby="skills-heading">
      <h2 id="skills-heading" className="section__title">
        What I've learned <span className="highlight">along the way</span>
      </h2>
      <ul className="skills__grid">
        {skillGroups.map((group) => (
          <SkillCard key={group.name} name={group.name} accent={group.accent}>
            {group.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </SkillCard>
        ))}
        <SkillCard name="Spoken languages" accent="yellow" wide>
          {spokenLanguages.map((language) => (
            <li key={language.name} className={language.learning ? "is-learning" : undefined}>
              <b>{language.name}</b> · {language.level}
            </li>
          ))}
        </SkillCard>
      </ul>
    </section>
  );
}
