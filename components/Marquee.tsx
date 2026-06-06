const ITEMS = [
  "React",
  "Next.js",
  "TypeScript",
  "Redux",
  "Tailwind CSS",
  "Performance",
  "Accessibility",
  "Component Systems",
];

export default function Marquee() {
  // duplicated so the loop is seamless
  const loop = [...ITEMS, ...ITEMS];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {loop.map((item, i) => (
          <span key={i}>{item}</span>
        ))}
      </div>
    </div>
  );
}
