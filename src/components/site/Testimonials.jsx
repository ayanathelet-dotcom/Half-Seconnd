import { Quote } from "lucide-react";
import { SITE } from "../../config/site.js";
import SplitWords from "../motion/SplitWords.jsx";
import Reveal from "../motion/Reveal.jsx";
import Marquee from "../motion/Marquee.jsx";
import { container } from "../../lib/status.js";

function Card({ t }) {
  return (
    <figure className="flex h-full w-[22rem] shrink-0 flex-col justify-between rounded-[1.75rem] bg-white p-7 shadow-card md:w-auto">
      <blockquote className="font-serif text-xl italic leading-snug">&ldquo;{t.quote}&rdquo;</blockquote>
      <figcaption className="mt-6 flex items-center gap-3">
        {t.avatar ? <img src={t.avatar} alt="" className="size-10 rounded-full object-cover" /> : <span className="size-10 rounded-full bg-sky" />}
        <span>
          <span className="block font-semibold">{t.name}</span>
          <span className="block text-sm text-mute">{t.role}</span>
        </span>
      </figcaption>
    </figure>
  );
}

// Empty by default. Add entries to SITE.testimonials in src/config/site.js
export default function Testimonials() {
  const items = SITE.testimonials;
  if (items.length === 0 && !SITE.showPlaceholders) return null;

  return (
    <section className="py-20 md:py-28">
      <div className={container}>
        <SplitWords text="Kind *words.*" className="text-center text-[clamp(2.5rem,5.5vw,4.5rem)]" />
      </div>

      {items.length > 3 ? (
        <Marquee className="mt-12" seconds={items.length * 9}>
          {items.map((t) => <Card key={t.name} t={t} />)}
        </Marquee>
      ) : items.length > 0 ? (
        <div className={`${container} mt-12 grid gap-6 md:grid-cols-3`}>
          {items.map((t, i) => <Reveal key={t.name} delay={i * 0.08}><Card t={t} /></Reveal>)}
        </div>
      ) : (
        <div className={`${container} mt-12 grid gap-6 md:grid-cols-3`}>
          {[0, 1, 2].map((i) => (
            <Reveal key={i} delay={i * 0.08}>
              <div className="flex h-56 flex-col justify-between rounded-[1.75rem] border border-dashed border-line bg-white/50 p-7">
                <Quote className="size-7 text-line" />
                <div className="space-y-2.5">
                  <div className="h-3 w-full animate-pulse rounded-full bg-line" />
                  <div className="h-3 w-3/4 animate-pulse rounded-full bg-line" />
                  <div className="mt-5 flex items-center gap-3">
                    <span className="size-9 rounded-full bg-line" />
                    <span className="h-3 w-24 rounded-full bg-line" />
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      )}
    </section>
  );
}
