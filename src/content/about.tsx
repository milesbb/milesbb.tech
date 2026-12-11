export const bio =
  "Software engineer who makes engineering teams ship faster. Currently building the platform and workflows behind a managed AI agent fleet at Sitemate, after 3 years in renewable energy fintech. Check out my RESUME for more details!";

export interface AboutItem {
  emoji: string;
  text: string;
}

export const aboutItems: AboutItem[] = [
  {
    emoji: "💼",
    text: "Software Engineer at Sitemate in Melbourne, Australia, on a small team focused on engineering speed. Before that, 3 years in Oxford, UK at a renewable energy fintech.",
  },
  {
    emoji: "🛠️",
    text: "Initially full stack and then focused into backend (both across cloud based dev-owned architecture and refactoring legacy code in statistical financial models). These days I build the platform and workflows for AI agents, but can still work comfortably full-stack.",
  },
  {
    emoji: "💪",
    text: "Led a multidisciplinary scrum team for a year and a half, with experience line-managing and interviewing.",
  },
  {
    emoji: "🗣️",
    text: "Can speak English, Danish and Swedish, can understand German (speaking is somewhat rusty but can get by), and my Mandarin is laughable but working towards HSK1. From the UK with a Danish background.",
  },
  {
    emoji: "🎓",
    text: "Did my degree in Prosthetics and Orthotics in Sweden and learnt Swedish so I could understand all of the jokes about Denmark.",
  },
  {
    emoji: "🏋",
    text: "Outside of trying to learn Mandarin, you can find me trying to hit my next Olympic Lifting PB or fiddling with whatever mechatronics project I've been working on recently.",
  },
];

export const skillColumns: string[][] = [
  [
    "TypeScript",
    "JavaScript",
    "Python",
    "NodeJS",
    "Express",
    "AWS",
    "MySQL",
    "PostgreSQL",
    "MongoDB",
  ],
  [
    "React",
    "ThreeJS",
    "ReactThreeFiber",
    "OpenTelemetry",
    "Claude Code",
    "MCP",
    "Git/Github",
    "Gitlabs",
    "Jira",
  ],
];

export const featuredProject = {
  title: "Checkout my playlist transfer website project!",
  url: "https://github.com/milesbb/playlist-transfer-backend",
  imageAlt: "Animated preview of the playlist transfer website",
} as const;

export const copyrightYear = new Date().getFullYear();
