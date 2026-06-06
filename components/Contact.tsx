import Reveal from "@/components/Reveal";

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="wrap">
        <Reveal>
          <span className="section-index">
            / <b>05</b> &nbsp;Contact
          </span>
        </Reveal>

        <Reveal>
          <h2>
            Let&apos;s build
            <br />
            something <span className="it">great.</span>
          </h2>
        </Reveal>

        <Reveal delay={1}>
          <p className="contact-lead">
            I&apos;m currently open to new front-end opportunities. If you have a role or a
            project where craft matters, I&apos;d love to hear from you.
          </p>
        </Reveal>

        <Reveal delay={2}>
          <div className="contact-links">
            <a className="contact-link" href="mailto:riyachaudhary132002@gmail.com" data-cursor>
              <span className="k">Email</span>
              <span className="v">
                riyachaudhary132002@gmail.com <span className="arrow">↗</span>
              </span>
            </a>
            <a
              className="contact-link"
              href="https://www.linkedin.com/in/riyachaudhary13"
              target="_blank"
              rel="noopener"
              data-cursor
            >
              <span className="k">LinkedIn</span>
              <span className="v">
                in/riyachaudhary13 <span className="arrow">↗</span>
              </span>
            </a>
            {/* <a className="contact-link" href="tel:+918077522471" data-cursor>
              <span className="k">Phone</span>
              <span className="v">
                +91 80775 22471 <span className="arrow">↗</span>
              </span>
            </a> */}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
