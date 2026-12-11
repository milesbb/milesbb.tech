/** All copy for the sections below the hero. */

export const intro = {
  headline: { lead: "I make engineering teams", highlight: "ship faster." },
  rows: [
    {
      label: "Now",
      text: "Building the platform and workflows behind a fleet of managed AI agents at Sitemate.",
    },
    {
      label: "Before",
      text: "Three years in renewable energy fintech, going from full stack to backend.",
    },
    {
      label: "Also",
      text: "Led a scrum team for a year and a half. Line-managed and interviewed engineers.",
    },
  ],
  offTheClock:
    "off the clock: 🏋️ chasing Olympic lifting PBs and 🤖 tinkering with mechatronics projects",
} as const;

export interface Stop {
  place: string;
  when?: string;
  text: string;
}

/** In travel order; the route map numbers its pins to match. */
export const stops: Stop[] = [
  {
    place: "Poole, UK",
    text: "From Poole, with Danish and Jamaican roots. A lifetime Bournemouth supporter.",
  },
  {
    place: "Northern Jutland, Denmark",
    text: "Moved to the northern Jutish countryside to study illustration and get closer to my Danish roots.",
  },
  {
    place: "Jönköping, Sweden",
    when: "2019–22",
    text: "Degree in Prosthetics and Orthotics. Learnt Swedish so I could understand the jokes about Denmark.",
  },
  {
    place: "Oxford, UK",
    when: "2023–26",
    text: "Three years at Aurora Energy Research. Gained IQ points by proximity to the University.",
  },
  {
    place: "Melbourne, Australia",
    when: "2026–now",
    text: "Moved here with my Australian partner. Working at Sitemate, an AI construction software company. Now a diehard Geelong Cats supporter.",
  },
];

export interface TimelineEntry {
  when: string;
  /** Airport-style code for where it happened. */
  code: string;
  title: string;
  text: string;
  note?: string;
  current?: boolean;
}

/** Experience and education, most recent first. */
export const timeline: TimelineEntry[] = [
  {
    when: "Apr 2026",
    code: "MEL",
    title: "Software Engineer, Sitemate",
    text: "Platform and workflows for managed AI agents. Infrastructure-as-code for agents, company-wide enablement, cost telemetry.",
    current: true,
  },
  {
    when: "Mar 2025",
    code: "OXF",
    title: "Software Engineer, Aurora Energy Research",
    text: "Architecture and process in financial model code. Ran a scrum team, line-managed juniors, interviewed.",
  },
  {
    when: "Jan 2023",
    code: "OXF",
    title: "Junior Software Engineer, Aurora Energy Research",
    text: "ECS job queue that cut waits by days.",
    note: "won Code of the Year for this one",
  },
  {
    when: "Jul 2022",
    code: "RMT",
    title: "Full-stack course, EPICODE",
    text: "Six intensive months of MERN and PERN, building on computer science at school and years as a hobbyist.",
  },
  {
    when: "Aug 2019",
    code: "JKG",
    title: "BSc Prosthetics and Orthotics, Jönköping University",
    text: "Bionic limbs, biomechanics and a thesis on 3D scanning accuracy.",
    note: "yes, really. ask me about it",
  },
];

export const timelineStatus = { current: "Home base", past: "Landed" } as const;

export interface SkillGroup {
  name: string;
  /** Accent colour for the label and the card's offset shadow. */
  accent: "blue" | "purple" | "orange" | "navy";
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    name: "Languages and frameworks",
    accent: "blue",
    items: ["TypeScript", "Python", "Node.js", "Express", "React"],
  },
  {
    name: "Cloud and data",
    accent: "purple",
    items: ["AWS (S3, Lambda, ECS, RDS, CloudFormation)", "MySQL", "PostgreSQL", "ClickHouse"],
  },
  {
    name: "AI and developer experience",
    accent: "orange",
    items: ["Managed AI agents", "Claude Code", "MCP", "Orca", "Agent infrastructure-as-code"],
  },
  {
    name: "Ways of working",
    accent: "navy",
    items: ["Leading teams", "Line management", "Technical interviewing", "Agile/Scrum"],
  },
];

export interface SpokenLanguage {
  name: string;
  level: string;
  learning?: boolean;
}

export const spokenLanguages: SpokenLanguage[] = [
  { name: "English", level: "native" },
  { name: "Danish", level: "heritage speaker" },
  { name: "Swedish", level: "B2" },
  { name: "German", level: "B2" },
  { name: "Mandarin", level: "learning", learning: true },
  { name: "Portuguese", level: "learning", learning: true },
];

export const copyrightYear = new Date().getFullYear();
