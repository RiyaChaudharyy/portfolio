import Reveal from "@/components/Reveal";

export default function About() {
  return (
    <section id="about">
      <div className="wrap">
        <h2 className="sr-only">About</h2>
        <Reveal>
          <span className="section-index">
            / <b>01</b> &nbsp;About
          </span>
        </Reveal>

        <div className="about-grid">
          <div className="about-body">
            <Reveal>
              <p className="lead-line">
                I turn complex requirements into clean, performant interfaces — and sweat
                the details most people never notice.
              </p>
            </Reveal>

            <Reveal delay={1}>
              <p style={{ marginTop: "2rem" }}>
                I&apos;m a front-end developer based in India with{" "}
                <strong>four years of experience</strong> across the React ecosystem. My
                focus is the part of engineering that users actually feel:{" "}
                <strong>load performance, accessibility, reusable architecture</strong>,
                and the small interactions that make a product feel considered.
              </p>
            </Reveal>

            <Reveal delay={2}>
              <p>
                Lately I&apos;ve been leading front-end work at <strong>Quokka Labs</strong>{" "}
                — shipping high-impact projects, building component libraries, owning
                CI/CD, and mentoring junior developers. I&apos;m always experimenting with
                how AI-assisted tooling can make the way we build faster and sharper.
              </p>
            </Reveal>
          </div>

          <Reveal delay={2}>
            <dl className="facts">
              <div className="fact">
                <dt>Based in</dt>
                <dd>Uttar Pradesh, India</dd>
              </div>
              <div className="fact">
                <dt>Experience</dt>
                <dd>4 years</dd>
              </div>
              <div className="fact">
                <dt>Focus</dt>
                <dd>React · Next.js · TS</dd>
              </div>
              <div className="fact">
                <dt>Currently</dt>
                <dd>Quokka Labs LLP</dd>
              </div>
              <div className="fact">
                <dt>Status</dt>
                <dd style={{ color: "var(--accent)" }}>Open to roles</dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
