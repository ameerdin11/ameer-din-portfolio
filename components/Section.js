export default function Section({ id, title, eyebrow, children, className = "" }) {
  return (
    <section id={id} className={`content-section ${className}`}>
      <div className="page-shell">
        <div className="section-heading">
          <p className="section-eyebrow">{eyebrow}</p>
          <h2>{title}</h2>
        </div>
        <div className="section-content">{children}</div>
      </div>
    </section>
  );
}
