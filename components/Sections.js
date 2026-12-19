import Section from "./Section";
import { site, skills, projects, experience, education } from "@/lib/site";

export function About() {
  return (
    <Section id="about" eyebrow="A little about me" title="Engineering with a human point of view.">
      <div className="about-layout">
        <div className="about-copy">
          {site.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <aside className="about-note">
          <span className="note-mark" aria-hidden="true">A</span>
          <p>Curious by nature. Thoughtful by design. Focused on building things people can rely on.</p>
        </aside>
      </div>
    </Section>
  );
}

export function Skills() {
  return (
    <Section id="skills" eyebrow="How I work" title="A versatile toolkit, applied with purpose." className="section-tinted">
      <dl className="skills-grid">
        {skills.map((skill) => (
          <div key={skill.group} className="skill-card">
            <dt>{skill.group}</dt>
            <dd>
              {skill.items.map((item) => <span key={item} className="skill-chip">{item}</span>)}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

export function Projects() {
  return (
    <Section id="projects" eyebrow="Projects" title="Projects built to solve real problems.">
      <p className="section-intro">
        A portfolio of my web, mobile, automation, and applied-AI projects.
      </p>
      <ul className="projects-grid">
        {projects.map((project, index) => (
          <li
            key={project.title}
            className={`project-card${project.featured ? " project-card-featured" : ""}`}
          >
            <div className="project-card-top">
              <span className="project-number">{String(index + 1).padStart(2, "0")}</span>
              {project.status && <span className="project-status">{project.status}</span>}
            </div>
            <p className="project-kind">{project.kind}</p>
            <h3>{project.title}</h3>
            <p className="project-description">{project.text}</p>
            <ul className="project-stack" aria-label={`${project.title} technologies`}>
              {project.stack.map((technology) => <li key={technology}>{technology}</li>)}
            </ul>
            {project.link ? (
              <a className="project-link" href={project.link} target="_blank" rel="noopener noreferrer">
                View project on GitHub <span aria-hidden="true">-&gt;</span>
              </a>
            ) : (
              <span className="project-link project-link-muted">Academic project</span>
            )}
          </li>
        ))}
      </ul>
      <a className="all-projects-link" href={site.github} target="_blank" rel="noopener noreferrer">
        More on GitHub <span aria-hidden="true">-&gt;</span>
      </a>
    </Section>
  );
}

export function Experience() {
  return (
    <Section id="experience" eyebrow="The path so far" title="Experience & education." className="section-tinted">
      <div className="experience-layout">
        <div>
          <h3 className="subsection-title">Experience</h3>
          <ol className="timeline">
            {experience.map((item) => (
              <li key={item.role + item.org} className="timeline-item">
                <span className="timeline-marker" aria-hidden="true" />
                <p className="timeline-period">{item.period}</p>
                <h4>{item.role}</h4>
                <p className="timeline-org">{item.org}</p>
                <p className="timeline-description">{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
        <aside className="education-card">
          <p className="education-label">Education</p>
          <p className="timeline-period">{education.period}</p>
          <h3>{education.degree}</h3>
          <p className="timeline-org">{education.school}</p>
          <p className="timeline-description">{education.note}</p>
        </aside>
      </div>
    </Section>
  );
}

export function Contact() {
  return (
    <footer id="contact" className="contact-section">
      <div className="page-shell contact-content">
        <p className="section-eyebrow">Have a project in mind?</p>
        <h2>Let&apos;s make something meaningful.</h2>
        <p className="contact-intro">
          I&apos;m open to thoughtful projects, collaborations, and opportunities to build useful products.
        </p>
        <div className="contact-actions">
          {site.email && (
            <a href={`mailto:${site.email}`} className="button button-light">Email me <span aria-hidden="true">-&gt;</span></a>
          )}
          <a href={site.github} target="_blank" rel="noopener noreferrer" className="button button-outline">
            GitHub <span aria-hidden="true">-&gt;</span>
          </a>
          {site.linkedin && (
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="button button-outline">
              LinkedIn <span aria-hidden="true">-&gt;</span>
            </a>
          )}
        </div>
        <div className="footer-bottom">
          <a href="#top" className="footer-brand">{site.name}</a>
          <p>&copy; {new Date().getFullYear()} {site.name}. Designed and built with care.</p>
          <a href="#top" className="back-to-top">Back to top <span aria-hidden="true">↑</span></a>
        </div>
      </div>
    </footer>
  );
}
