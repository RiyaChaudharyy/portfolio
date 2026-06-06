"use client";

import Reveal from "@/components/Reveal";

type Project = {
  num: string;
  title: string;
  period: string;
  desc: string;
  chips: string[];
  /** Add a live URL or case-study link to turn this card into a clickable link. */
  url?: string;
};

const PROJECTS: Project[] = [
  {
    num: "01",
    title: "Run The Day",
    period: "Jan 2025 – Present",
    desc: "A US-based race registration and live-results platform serving race directors, runners, and volunteers. Built real-time result publishing and director–participant messaging over WebSockets, plus flexible low-code race creation with React Hook Form and Plasmic.",
    chips: [
      "Next.js",
      "TypeScript",
      "Material UI",
      "Tailwind",
      "WebSocket",
      "React Hook Form",
      "Plasmic",
    ],
    url: "https://runtheday.com/",
  },
  {
    num: "02",
    title: "LearnLoft",
    period: "Jul 2024 – Feb 2025",
    desc: "Led UI development from the ground up for a multi-role learning platform spanning Admin, Company Admin, Trainer, and Learner. Designed role-specific flows and a responsive, engaging interface with Styled Components and shadcn/ui.",
    chips: ["React", "Zustand", "Styled Components", "shadcn/ui"],
    url: "https://learnloft.com/leadership-growth-plan/",
  },
  {
    num: "03",
    title: "Warrumleer",
    period: "Mar 2024 – Jul 2024",
    desc: "A trip-management platform where drivers publish routes and stops and users book trips for product delivery. Built efficient state management with Redux and interactive route mapping with the Google Maps and Geoapify APIs.",
    chips: ["React", "Redux", "Google Maps API", "Geoapify"],
  },
  {
    num: "04",
    title: "Vacademy",
    period: "Sep 2022 – Feb 2024",
    desc: "A learning management system for Tata AIA with super-admin, admin, trainer, and learner roles. Implemented secure onboarding, granular permissions, and end-to-end user and learning management.",
    chips: ["React", "JavaScript", "jQuery", "LMS"],
    url : "https://vacademy.tataaia.com/"
  },
];

export default function Work() {
  const onCardMove = (e: React.MouseEvent<HTMLElement>) => {
    const card = e.currentTarget;
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", e.clientX - r.left + "px");
    card.style.setProperty("--my", e.clientY - r.top + "px");
  };

  return (
    <section id="work">
      <div className="wrap">
        <Reveal>
          <span className="section-index">
            / <b>04</b> &nbsp;Selected Work
          </span>
        </Reveal>

        <div className="work-head">
          <Reveal>
            <h2>
              Things I&apos;ve
              <br />
              built.
            </h2>
          </Reveal>
          <Reveal delay={1}>
            <p className="note">
              Recent front-end work across real-time platforms, learning
              systems, and logistics — built for performance, clarity, and
              scale.
            </p>
          </Reveal>
        </div>

        <Reveal>
          <div className="work-grid">
            {PROJECTS.map((p) => (
              <article
                className="card"
                key={p.num}
                onMouseMove={onCardMove}
                data-cursor
              >
                <div className="cardnum">— {p.num}</div>
                <div className="card-meta">{p.period}</div>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <div className="chips">
                  {p.chips.map((c) => (
                    <span className="chip" key={c}>
                      {c}
                    </span>
                  ))}
                </div>
                {p.url && (
                  <a
                    className="open"
                    href={p.url}
                    target="_blank"
                    rel="noopener"
                  >
                    View project <span className="arrow">↗</span>
                  </a>
                )}
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
