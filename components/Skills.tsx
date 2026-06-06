import Reveal from "@/components/Reveal";

const CATEGORIES = [
  { ix: "01", title: "Languages", items: ["JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3"] },
  { ix: "02", title: "Frameworks", items: ["React.js", "Next.js", "Redux"] },
  { ix: "03", title: "Styling", items: ["Tailwind CSS", "Material UI", "Bootstrap", "Sass"] },
  { ix: "04", title: "Testing", items: ["Jest", "React Testing Library"] },
  { ix: "05", title: "Tooling & Cloud", items: ["Git & CI/CD", "Jira", "Vercel", "AWS"] },
  { ix: "06", title: "API & Protocols", items: ["REST API", "GraphQL", "Socket.io"] },
  {
    ix: "07",
    title: "AI",
    items: ["Prompt Engineering", "MCP", "AI-Assisted Development", "Agentic Workflows", "skills.md"],
  },
  { ix: "08", title: "AI Tools", items: ["Codex", "Cursor", "Copilot", "Claude Code", "Gemini"] },
];

export default function Skills() {
  return (
    <section id="skills">
      <div className="wrap">
        <h2 className="sr-only">Skills</h2>
        <Reveal>
          <span className="section-index">
            / <b>02</b> &nbsp;Toolkit
          </span>
        </Reveal>

        <Reveal>
          <div className="skills-grid">
            {CATEGORIES.map((cat) => (
              <div className="skill-cat" key={cat.ix} data-cursor>
                <h3>
                  <span className="ix">{cat.ix}</span> {cat.title}
                </h3>
                <ul>
                  {cat.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
