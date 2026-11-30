import { Link } from "react-router-dom";
import Logo from "../ui/Logo.jsx";
import { SITE } from "../../config/site.js";
import { container } from "../../lib/status.js";

export default function Footer() {
  return (
    <footer className="overflow-hidden pt-16">
      <div className={`${container} grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]`}>
        <div>
          <Logo />
          <p className="mt-4 max-w-xs leading-relaxed text-mute">Video shooting and editing for brands and creators.</p>
        </div>
        <div>
          <p className="text-sm font-medium text-mute">Explore</p>
          <ul className="mt-4 space-y-2.5 font-medium">
            <li><Link to="/work" className="hover:text-chroma">Work</Link></li>
            <li><Link to="/#services" className="hover:text-chroma">Services</Link></li>
            <li><Link to="/#faq" className="hover:text-chroma">FAQ</Link></li>
            <li><Link to="/contact" className="hover:text-chroma">Book a call</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-medium text-mute">Get in touch</p>
          <ul className="mt-4 space-y-2.5 font-medium">
            <li><a href={`mailto:${SITE.email}`} className="hover:text-chroma">{SITE.email}</a></li>
            {SITE.socials.map((s) => (
              <li key={s.label}><a href={s.href} target="_blank" rel="noreferrer" className="hover:text-chroma">{s.label}</a></li>
            ))}
          </ul>
        </div>
      </div>

      <p aria-hidden="true" className="mt-16 select-none whitespace-nowrap bg-gradient-to-b from-ink/15 to-transparent bg-clip-text text-center font-serif text-[clamp(4rem,17vw,15rem)] font-semibold italic leading-[0.85] tracking-tight text-transparent">
        {SITE.name}
      </p>
      <div className="border-t border-line">
        <div className={`${container} py-5 text-sm text-mute`}>&copy; {new Date().getFullYear()} {SITE.name}. All rights reserved.</div>
      </div>
    </footer>
  );
}
