"use client";

import { useEffect, useRef } from "react";
import Reveal from "@/components/Reveal";

const STATS = [
  { to: 4, suffix: "", label: "Years building UI" },
  { to: 40, suffix: "%", label: "Faster load times" },
  { to: 95, suffix: "+", label: "Lighthouse score" },
  { to: 3, suffix: "", label: "Developers mentored" },
];

export default function Stats() {
  const bandRef = useRef<HTMLDivElement>(null);
  const done = useRef(false);

  useEffect(() => {
    const band = bandRef.current;
    if (!band) return;

    const run = () => {
      if (done.current) return;
      done.current = true;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      band.querySelectorAll<HTMLElement>(".count").forEach((el) => {
        const target = parseInt(el.dataset.to || "0", 10);
        if (reduce) {
          el.textContent = String(target);
          return;
        }
        const dur = 1500;
        let start: number | null = null;
        const step = (ts: number) => {
          if (start === null) start = ts;
          const p = Math.min((ts - start) / dur, 1);
          const eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
          el.textContent = String(Math.round(eased * target));
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    };

    if (!("IntersectionObserver" in window)) {
      run();
      return;
    }
    const io = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            run();
            obs.disconnect();
          }
        });
      },
      { threshold: 0.4 }
    );
    io.observe(band);
    return () => io.disconnect();
  }, []);

  return (
    <Reveal>
      <div className="stats-band" ref={bandRef}>
        <div className="wrap" style={{ paddingInline: 0 }}>
          <div className="stats">
            {STATS.map((s) => (
              <div className="stat" key={s.label} data-cursor>
                <div className="num">
                  <span className="count" data-to={s.to}>
                    0
                  </span>
                  {s.suffix && <span className="suffix">{s.suffix}</span>}
                </div>
                <div className="label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Reveal>
  );
}
