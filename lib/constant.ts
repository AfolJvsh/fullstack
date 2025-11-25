export type Event = {
  title: string;
  image: string;
  location: string;
  slug: string;
  date: string; // human readable date
  time: string; // human readable time
  description?: string;
  tags?: string[];
  link?: string;
  featured?: boolean;
};

export const events: Event[] = [
  {
    title: "FullStack DevFest 2026",
    image: "/images/event-full.png",
    location: "San Francisco, CA, USA",
    slug: "fullstack-devfest-2026",
    date: "2026-02-20",
    time: "09:00 - 18:00 PST",
    description:
      "A full-stack developer festival covering modern web, mobile, and backend technologies with hands-on workshops and lightning talks.",
    tags: ["fullstack", "workshops", "web"],
    link: "https://fullstackdevfest.example.com",
    featured: true,
  },
  {
    title: "React Summit 2026",
    image: "/images/event1.png",
    location: "Amsterdam, Netherlands",
    slug: "react-summit-2026",
    date: "2026-03-10",
    time: "09:30 - 17:30 CET",
    description:
      "One of the largest React conferences in Europe with core team talks and community-led sessions.",
    tags: ["react", "frontend", "javascript"],
    link: "https://reactsummit.com",
  },
  {
    title: "Google I/O 2026",
    image: "/images/event2.png",
    location: "Mountain View, CA, USA",
    slug: "google-io-2026",
    date: "2026-05-14",
    time: "10:00 - 18:00 PDT",
    description:
      "Google's annual developer conference showcasing new products, APIs, and platform updates across Android, Web, and Cloud.",
    tags: ["android", "web", "cloud"],
    link: "https://events.google.com/io",
  },
  {
    title: "HackDX 2026 (Global Hackathon)",
    image: "/images/event3.png",
    location: "Remote",
    slug: "hackdx-2026",
    date: "2026-04-18",
    time: "48hr hackathon",
    description:
      "A weekend-long global hackathon focusing on developer experience, open APIs, and rapid prototypes. Prizes for accessibility and sustainability projects.",
    tags: ["hackathon", "community", "remote"],
    link: "https://hackdx.example.com",
  },
  {
    title: "NodeConf EU 2026",
    image: "/images/event4.png",
    location: "Dublin, Ireland",
    slug: "nodeconf-eu-2026",
    date: "2026-06-22",
    time: "09:00 - 17:00 IST",
    description:
      "Deep dives into Node.js core, ecosystem tooling, and server-side performance led by core contributors and industry experts.",
    tags: ["nodejs", "backend", "performance"],
    link: "https://www.nodeconf.eu",
  },
  {
    title: "DevOpsDays Berlin 2026",
    image: "/images/event5.png",
    location: "Berlin, Germany",
    slug: "devopsdays-berlin-2026",
    date: "2026-09-10",
    time: "09:00 - 17:00 CEST",
    description:
      "Community-focused DevOps conference with talks, open spaces, and hands-on sessions about observability and SRE practices.",
    tags: ["devops", "sre", "observability"],
    link: "https://devopsdays.org/events/2026-berlin/",
  },
  {
    title: "Open Source Summit 2026",
    image: "/images/event6.png",
    location: "Tokyo, Japan",
    slug: "open-source-summit-2026",
    date: "2026-11-02",
    time: "10:00 - 18:00 JST",
    description:
      "A multi-day event bringing together open source project maintainers, contributors, and companies to collaborate and learn best practices.",
    tags: ["open-source", "community"],
    link: "https://opensource-summit.example.com",
  },
];
