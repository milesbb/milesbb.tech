export const bio =
  "Fullstack engineer constantly learning and developing my skills. 3 YoE with heaps of teamwork and plenty of leadership experience (incl. line managing and interviewing). Check out my RESUME for more details!";

export interface AboutItem {
  emoji: string;
  text: string;
}

export const aboutItems: AboutItem[] = [
  {
    emoji: "💼",
    text: "Been working as a Software Engineer in Oxford, UK for the past 3 years at a renewable energy fintech.",
  },
  {
    emoji: "🛠️",
    text: "Initially full stack and then focused into backend (both across cloud based dev-owned architecture and refactoring legacy code in statistical financial models) but can still work comfortably full-stack.",
  },
  {
    emoji: "💪",
    text: "Lead a team for the last year and a half and experience line-managing and interviewing.",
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
  ["React", "HTML", "CSS", "Redux", "ThreeJS", "ReactThreeFiber", "Git/Github", "Gitlabs", "Jira"],
];

export const featuredProject = {
  title: "Checkout my playlist transfer website project!",
  url: "https://github.com/milesbb/playlist-transfer-backend",
  imageAlt: "Animated preview of the playlist transfer website",
} as const;

export const copyrightYear = 2022;
