import { site } from "@/lib/site";

const links = [
  { href: "#projects", label: "Projects" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Expertise" },
  { href: "#experience", label: "Experience" },
];

export default function Nav() {
  return (
    <header className="site-header">
      <nav className="page-shell nav-shell" aria-label="Main navigation">
        <a href="#top" className="brand" aria-label={`${site.name}, home`}>
          <span className="brand-mark">A</span>
          <span>{site.name}</span>
        </a>
        <ul className="nav-links">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
        <a href="#contact" className="nav-contact">Let&apos;s talk <span aria-hidden="true">-&gt;</span></a>
      </nav>
    </header>
  );
}
