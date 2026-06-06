"use client";

import { useRef } from "react";

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  const onMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const hero = heroRef.current;
    const glow = glowRef.current;
    if (!hero || !glow) return;
    if (!window.matchMedia("(pointer:fine)").matches) return;
    const r = hero.getBoundingClientRect();
    glow.style.left = e.clientX - r.left + "px";
    glow.style.top = e.clientY - r.top + "px";
  };

  return (
    <header className="hero" id="top" ref={heroRef} onMouseMove={onMouseMove}>
      <div className="hero-glow" ref={glowRef} aria-hidden="true" />
      <div className="hero-grid-lines" aria-hidden="true" />

      <div className="wrap">
        <p className="hero-eyebrow anim d0">
          <span className="pulse" /> Front-End Developer · React Specialist
        </p>

        <h1 className="anim d1">
          Riya <span className="it">Chaudhary</span>
        </h1>

        <p className="hero-sub anim d2">
          I craft fast, accessible &amp; beautiful web interfaces.
        </p>

        <p className="hero-lead anim d3">
          Four years building <b>responsive, high-performance applications</b> with the
          React ecosystem — React, Next.js, Redux &amp; TypeScript. Currently shipping
          high-impact front-ends at Quokka Labs.
        </p>

        <div className="hero-cta anim d4">
          <a href="#work" className="btn btn-primary" data-cursor>
            View selected work <span className="arrow">→</span>
          </a>
          <a href="#contact" className="btn btn-ghost" data-cursor>
            Get in touch
          </a>
        </div>
      </div>

      <div className="hero-foot">
        <span>Uttar Pradesh, India · IST</span>
        <span className="scroll-hint">
          Scroll <span className="line" />
        </span>
      </div>
    </header>
  );
}
