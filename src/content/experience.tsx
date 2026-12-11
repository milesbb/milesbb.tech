import type { ReactNode } from "react";

import aktiv from "../assets/logos/aktivlogo.png";
import arkwright from "../assets/logos/arkwrightimg.png";
import aurora from "../assets/logos/auroralogo.png";
import cultureHustle from "../assets/logos/culturehustlelogo.png";
import epicode from "../assets/logos/epicodelogo.png";
import ju from "../assets/logos/julogo.jpeg";
import oxford from "../assets/logos/oxfordlogo.png";
import sitemate from "../assets/logos/sitematelogo.png";
import skane from "../assets/logos/skaneuvhlogo.jpeg";
import strive from "../assets/logos/strivelogo.png";
import uniq from "../assets/logos/uniqlogo.png";
import ExternalLink from "../components/ExternalLink";

export interface Logo {
  src: string;
  /** Intrinsic pixel size, so the browser can reserve space before the image loads. */
  width: number;
  height: number;
  alt: string;
  /** "full" fills the logo column; "half" lets two logos sit side by side. */
  size: "full" | "half";
  /** Bootstrap spacing utilities that vertically position the logo. */
  className?: string;
}

export interface TimelineEntry {
  id: string;
  /** Role or qualification. Omitted for awards, which show only the organisation. */
  title?: string;
  organisation: string;
  url: string;
  /** Text shown when hovering the logo. */
  tooltip: string;
  logos: Logo[];
  /** Extra class on the logo column, used to vertically centre it against long text. */
  logoColumnClassName?: string;
  body: ReactNode;
}

const AURORA_URL = "https://auroraer.com/";
const SITEMATE_URL = "https://sitemate.com/";
const AKTIV_URL = "https://www.aktivortopedteknik.se/";
const UNIQ_URL = "https://www.uniq.ox.ac.uk/";
const ARKWRIGHT_URL = "https://www.arkwright.org.uk/";
const EPICODE_URL = "https://epicode.com/en/";
const JU_URL = "https://ju.se/en";

const auroraLogo: Logo = {
  src: aurora,
  width: 1181,
  height: 273,
  alt: "Aurora Energy Research logo",
  size: "full",
  className: "mt-5 mb-4",
};

export const experience: TimelineEntry[] = [
  {
    id: "sitemate-software-engineer",
    title: "Software Engineer",
    organisation: "Sitemate",
    url: SITEMATE_URL,
    tooltip: "Click to visit Sitemate's Website!",
    logos: [
      {
        src: sitemate,
        width: 462,
        height: 120,
        alt: "Sitemate logo",
        size: "full",
        className: "mt-5 mb-4",
      },
    ],
    logoColumnClassName: "auroraCont",
    body: (
      <>
        <p>Apr 2026 - Present</p>
        <p>
          Part of a small team whose mission is to{" "}
          <strong>make delivery faster for the whole engineering team</strong>, from idea to
          production, owning the platform and workflows for <strong>managed AI agents</strong>.
        </p>
        <p>
          Built the <strong>infrastructure-as-code workflow for managed AI agents</strong>, now the
          standard for agent definitions maintained by contributors across four departments.
        </p>
        <p>
          <strong>Developed training on how to build agents</strong> and led enablement for a
          company-wide agent-building week.
        </p>
        <p>
          Helped roll out <strong>error-analysis agents</strong> to production alert channels and
          built <strong>cost telemetry for the agent fleet</strong>, with spend attributed by team,
          agent and model.
        </p>
      </>
    ),
  },
  {
    id: "aurora-software-engineer",
    title: "Software Engineer",
    organisation: "Aurora Energy Research",
    url: AURORA_URL,
    tooltip: "Click to visit Aurora Energy Research's Website!",
    logos: [auroraLogo],
    logoColumnClassName: "auroraCont",
    body: (
      <>
        <p>Mar 2025 - Mar 2026</p>
        <p>
          Mostly worked day to day <strong>improving architecture and processes</strong> within
          heavily statistical financial model code. Worked to further develop collaboration between
          Engineering and Modelling departments.
        </p>
        <p>
          <strong>Ran a multidisciplinary scrum team</strong> with modellers and software engineers
        </p>
        <p>
          Helped start <strong>'Continuous Improvement'</strong> guild to try and avoid stagnation,
          improve feeling of devs
          <strong>'having a say' within the team (introduced health check system</strong> a la
          'Spotify'), and constantly <strong>examined and improved our processes</strong>
        </p>
        <p>
          <strong>
            Ran 1st and 2nd round interviews and line managed Junior Software Engineers
          </strong>
        </p>
      </>
    ),
  },
  {
    id: "aurora-junior-software-engineer",
    title: "Junior Software Engineer",
    organisation: "Aurora Energy Research",
    url: AURORA_URL,
    tooltip: "Click to visit Aurora Energy Research's Website!",
    logos: [auroraLogo],
    logoColumnClassName: "auroraCont",
    body: (
      <>
        <p>Jan 2023 - Mar 2025</p>
        <p>
          Full-stack responsibilities within <strong>micro-services</strong> and{" "}
          <strong>micro-frontend</strong> architectures primarily in{" "}
          <strong>Typescript, MySQL, and AWS services including S3, Lambda, and more.</strong>
        </p>
        <p>
          Part of the development and architectural testing of{" "}
          <strong>fintech SaaS and MaaS (Modelling-as-a-Service) solutions</strong> that handle bulk
          data and deliver <strong>bespoke financial simulations and analysis</strong> to internal
          and external customers.
        </p>
        <p>
          Based in Oxford, at <ExternalLink href={AURORA_URL}>Aurora Energy Research</ExternalLink>{" "}
          head office Software Engineering department often working inter-disciplinarily with
          analysts and modellers in both <strong>Typescript and Python</strong>
        </p>
      </>
    ),
  },
  {
    id: "aktiv-intern",
    title: "Intern Prosthetist/Orthotist",
    organisation: "Aktiv Ortopedteknik/University Hospital Skåne",
    url: AKTIV_URL,
    tooltip: "Click to visit Aktiv Ortopedteknik's Website!",
    logos: [
      { src: aktiv, width: 323, height: 130, alt: "Aktiv Ortopedteknik logo", size: "half" },
      { src: skane, width: 245, height: 140, alt: "Skåne University Hospital logo", size: "half" },
    ],
    logoColumnClassName: "aktivCont",
    body: (
      <>
        <p>Nov 2021 - Jan 2022</p>
        <p>
          Clinical placement in Lund, Sweden, working hands-on with patients and collaborating in
          multidisciplinary teams within{" "}
          <ExternalLink href="https://vard.skane.se/en/skane-university-hospital/">
            Skåne University-Hosptial
          </ExternalLink>{" "}
          and <ExternalLink href={AKTIV_URL}>Aktiv Ortopedteknik Lund</ExternalLink>.
        </p>
        <p>
          Gained experience with hospital/clinical patient records database infrastructure and
          mechanical and quality-of-life control software for myo-electric (muscle based electrical
          signal) and microprocessor prosthetics.
        </p>
      </>
    ),
  },
  {
    id: "culture-hustle",
    title: "Software Developer",
    organisation: "Culture Hustle",
    url: "https://culturehustle.com/",
    tooltip: "Click to visit Culture Hustle's Website!",
    logos: [
      {
        src: cultureHustle,
        width: 225,
        height: 225,
        alt: "Culture Hustle logo",
        size: "full",
        className: "mt-4",
      },
    ],
    body: (
      <>
        <p>May-Dec 2019</p>
        <p>
          Previously a production assistant, I was hired to design and code an AI chatbot to assist
          customers when visiting the e-commerce website
        </p>
        <p>Bot was programmed in AIML 2.0 within PandoraBots CI/CD infrastructure</p>
      </>
    ),
  },
  {
    id: "uniq",
    organisation: "UNIQ Official Oxford University Summer School",
    url: UNIQ_URL,
    tooltip: "Click to visit Oxford University's UNIQ Programme Website!",
    logos: [
      { src: uniq, width: 360, height: 360, alt: "UNIQ logo", size: "half", className: "mt-5" },
      {
        src: oxford,
        width: 300,
        height: 300,
        alt: "University of Oxford logo",
        size: "half",
        className: "mt-5",
      },
    ],
    body: (
      <>
        <p>2017</p>
        <p>
          'UNIQ is the <strong>University of Oxford’s</strong> access programme for state school
          students. We prioritise places for{" "}
          <strong>students with good grades from backgrounds that are under-represented</strong> at
          Oxford and other universities.' -{" "}
          <strong>
            <ExternalLink href={UNIQ_URL}>Oxford University UNIQ</ExternalLink>
          </strong>
        </p>
        <p>
          Official <strong>Oxford University</strong> run summer school with specialisation in
          Engineering, Solid Mechanics, and Engineering software including MATLAB and C++
        </p>
      </>
    ),
  },
  {
    id: "arkwright",
    organisation: "Arkwright Engineering Scholarship",
    url: ARKWRIGHT_URL,
    tooltip: "Click to visit Arkwright Scholarships Trust's Website!",
    logos: [
      {
        src: arkwright,
        width: 900,
        height: 600,
        alt: "Arkwright Engineering Scholarships logo",
        size: "full",
        className: "mt-4",
      },
    ],
    body: (
      <>
        <p>2016</p>
        <p>
          'The Arkwright Engineering Scholarships programme is the{" "}
          <strong>most esteemed scholarship scheme of its type in the UK</strong> with over 6,000
          Scholarships awarded to date.' -{" "}
          <strong>
            <ExternalLink href={ARKWRIGHT_URL}>Arkwright Scholarships Trust</ExternalLink>
          </strong>
        </p>
        <p>
          Received engineering scholarship after rigorous multi-stage test process and engineering
          portfolio presentation at the <strong>University of Southampton</strong>
        </p>
        <p>
          Connected with arkwright scholarship sponsor at UK-based defense firm{" "}
          <strong>Ultra Electronics</strong>
        </p>
      </>
    ),
  },
];

export const education: TimelineEntry[] = [
  {
    id: "epicode",
    title: "Full-Stack Developer Course",
    organisation: "EPICODE (AKA Strive School)",
    url: EPICODE_URL,
    tooltip: "Click to visit Epicode's Website!",
    logos: [
      { src: epicode, width: 200, height: 200, alt: "EPICODE logo", size: "half" },
      { src: strive, width: 890, height: 250, alt: "Strive School logo", size: "half" },
    ],
    body: (
      <>
        <p>Jul - Dec 2022</p>
        <p>
          High-intensity highly-rated Full-Stack (MERN + PERN) Development Course (Formerly known as
          Strive School)
        </p>
        <p>
          <ExternalLink href={EPICODE_URL}>More info</ExternalLink>
        </p>
      </>
    ),
  },
  {
    id: "jonkoping",
    title: "BSc Prosthetics and Orthotics (Orthopaedic Engineering)",
    organisation: "Jönköping University",
    url: JU_URL,
    tooltip: "Click to visit Jönköping University's Website!",
    logos: [
      {
        src: ju,
        width: 2702,
        height: 1201,
        alt: "Jönköping University logo",
        size: "full",
        className: "mt-5 mb-4",
      },
    ],
    body: (
      <>
        <p>2019-2022</p>
        <p>Grade: Swedish 'Godkänd', equivalent to UK 2:1 </p>
        <p>
          Clinical, tech, and research focused degree at{" "}
          <ExternalLink href={JU_URL}>Jönköping University</ExternalLink> in Sweden.
        </p>
        <p>
          Included modules on clinical prosthetics/orthotics, general and solid mechanics and
          mathematics, and 2D/3D spatial data capture and processing with two clinical placements.
        </p>
        <p>
          Thesis on 3D scanning spatial data accuracy and reliability (
          <ExternalLink href="http://www.diva-portal.org/smash/record.jsf?pid=diva2%3A1665350&dswid=-7765">
            Available here
          </ExternalLink>
          )
        </p>
      </>
    ),
  },
];
