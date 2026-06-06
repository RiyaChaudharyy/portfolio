export default function Footer() {
  return (
    <footer>
      <div
        className="wrap"
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          gap: "1rem",
          width: "100%",
          alignItems: "center",
        }}
      >
        <span>© 2026 Riya Chaudhary — Built with care.</span>
        <a href="#top" className="to-top" data-cursor>
          Back to top <span>↑</span>
        </a>
      </div>
    </footer>
  );
}
