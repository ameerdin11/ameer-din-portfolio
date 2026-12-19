import Image from "next/image";
import { site } from "@/lib/site";

export default function Hero() {
  return (
    <section id="top" className="hero-section">
      <div className="page-shell hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="status-dot" aria-hidden="true" />
            Software engineer <span aria-hidden="true">/</span> web, mobile & AI
          </p>
          <h1>
            Thoughtful software.
            <span>Built to make a difference.</span>
          </h1>
          <p className="hero-intro">{site.intro}</p>
          <div className="hero-actions">
            <a href="#projects" className="button button-primary">
              Explore my work <span aria-hidden="true">-&gt;</span>
            </a>
            <a href="#contact" className="button button-secondary">
              Get in touch
            </a>
          </div>
          <div className="hero-meta">
            <span>{site.location}</span>
            {site.openToWork && (
              <span className="availability">
                <span className="status-dot" aria-hidden="true" />
                Open to opportunities
              </span>
            )}
          </div>
        </div>

        <figure className="portrait-card">
          <div className="portrait-image">
            <Image
              src="/ameer.png"
              alt={`Professional portrait of ${site.name}`}
              fill
              priority
              sizes="(max-width: 768px) 85vw, 420px"
              className="object-cover"
            />
          </div>
          <figcaption className="portrait-caption">
            <span className="portrait-name">{site.name}</span>
            <span>{site.title}</span>
          </figcaption>
          <span className="portrait-index" aria-hidden="true">AD / 01</span>
        </figure>
      </div>
      <div className="page-shell focus-strip">
        <p>Product-minded engineering</p>
        <p>Full-stack development</p>
        <p>Applied AI & computer vision</p>
      </div>
    </section>
  );
}
