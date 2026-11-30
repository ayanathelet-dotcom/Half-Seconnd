import { SITE } from "../../config/site.js";
import Reveal from "../motion/Reveal.jsx";
import Marquee from "../motion/Marquee.jsx";
import { container } from "../../lib/status.js";

// Empty by default. Add logos to SITE.clients in src/config/site.js
export default function Clients() {
  const has = SITE.clients.length > 0;
  if (!has && !SITE.showPlaceholders) return null;

  return (
    <section className="pb-6 pt-2">
      <div className={container}>
        <Reveal>
          <p className="text-center text-sm font-medium text-mute">Trusted by brands and creators</p>
        </Reveal>
        {has ? (
          <Marquee className="mt-8" seconds={Math.max(24, SITE.clients.length * 6)}>
            {SITE.clients.map((c) => (
              <img key={c.name} src={c.logo} alt={c.name} className="h-8 w-auto opacity-60 grayscale transition hover:opacity-100 hover:grayscale-0" />
            ))}
          </Marquee>
        ) : (
          <Reveal delay={0.1} className="mt-8 flex flex-wrap items-center justify-center gap-4">
            {[0, 1, 2, 3, 4].map((i) => (
              <span key={i} aria-hidden="true" className="h-10 w-28 animate-pulse rounded-full border border-dashed border-ink/15 bg-white/70" style={{ animationDelay: `${i * 0.2}s` }} />
            ))}
          </Reveal>
        )}
      </div>
    </section>
  );
}
