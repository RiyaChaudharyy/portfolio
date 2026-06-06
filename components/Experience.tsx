import Reveal from "@/components/Reveal";

export default function Experience() {
  return (
    <section id="experience">
      <div className="wrap">
        <h2 className="sr-only">Experience</h2>
        <Reveal>
          <span className="section-index">
            / <b>03</b> &nbsp;Experience
          </span>
        </Reveal>

        <Reveal>
          <div className="xp-item" data-cursor>
            <div className="xp-meta">
              <div className="period">07/2024 — Present</div>
              <span className="tag">Current</span>
            </div>
            <div className="xp-body">
              <h3>Quokka Labs LLP</h3>
              <div className="role">Software Developer L-1</div>
              <ul>
                <li>
                  Led front-end development for high-impact projects, improving{" "}
                  <b>performance, scalability and cloud deployment</b> with AWS &amp; Vercel.
                </li>
                <li>
                  Built reusable React components and a <b>Redux-based state layer</b> for
                  efficient, maintainable apps.
                </li>
                <li>
                  Optimized front-end performance via code-splitting, lazy loading and image
                  optimization — achieving a <b>Lighthouse score of 95+</b>.
                </li>
                <li>
                  Mentored <b>3 junior developers</b> through pair programming and code reviews.
                </li>
                <li>
                  Owned <b>CI/CD pipelines</b> with Vercel and Git-based workflows for faster,
                  reliable releases.
                </li>
                <li>
                  Used GitHub Copilot and AI-assisted tooling — plus prompt engineering — to
                  boost development productivity.
                </li>
              </ul>
            </div>
          </div>

          <div className="xp-item" data-cursor>
            <div className="xp-meta">
              <div className="period">04/2022 — 05/2024</div>
              <span className="tag">2 years</span>
            </div>
            <div className="xp-body">
              <h3>Taction Software</h3>
              <div className="role">Software Engineer</div>
              <ul>
                <li>
                  Built interactive front-end components for a <b>credit management system</b>{" "}
                  using React.js &amp; Material UI.
                </li>
                <li>
                  Developed core product modules with a focus on{" "}
                  <b>scalability and maintainability</b>.
                </li>
                <li>
                  Debugged and optimized legacy code, <b>reducing load time by 30%</b> and
                  eliminating memory leaks.
                </li>
                <li>
                  Worked in bi-weekly sprints, consistently meeting story-point commitments
                  alongside QA and backend teams.
                </li>
              </ul>
            </div>
          </div>

          <div className="xp-item" data-cursor>
            <div className="xp-meta">
              <div className="period">2019 — 2023</div>
              <span className="tag">Education</span>
            </div>
            <div className="xp-body">
              <h3>B.Tech</h3>
              <div className="role">R.D. Engineering College</div>
              <ul>
                <li>
                  Bachelor of Technology — foundation in computer science &amp; engineering
                  fundamentals.
                </li>
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
