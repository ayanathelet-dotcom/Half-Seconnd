import { useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import SplitWords from "../motion/SplitWords.jsx";
import Reveal from "../motion/Reveal.jsx";
import { container, ease } from "../../lib/status.js";

const FORMATS = [
  { id: "9:16", name: "Vertical", where: "Reels, Shorts and TikTok", frame: "h-72 aspect-[9/16] sm:h-80" },
  { id: "1:1", name: "Square", where: "Feed posts and carousels", frame: "h-72 aspect-square sm:h-80" },
  { id: "16:9", name: "Widescreen", where: "YouTube, websites and film", frame: "w-full max-w-[34rem] aspect-video" },
];

export default function FormatMorph() {
  const [active, setActive] = useState(FORMATS[0]);

  return (
    <section className="py-20 md:py-28">
      <div className={`${container} text-center`}>
        <SplitWords text="One edit, *every* format." className="mx-auto max-w-3xl text-[clamp(2.5rem,5.5vw,4.5rem)]" />
        <Reveal delay={0.1}>
          <p className="mx-auto mt-5 max-w-lg text-lg text-mute">We deliver the same story reframed for every place it will be watched.</p>
        </Reveal>

        <Reveal delay={0.2} className="mt-10 flex justify-center">
          <LayoutGroup>
            <div role="tablist" aria-label="Video format" className="relative inline-flex rounded-full border border-line bg-white p-1.5 shadow-sm">
              {FORMATS.map((f) => (
                <button
                  key={f.id}
                  role="tab"
                  aria-selected={active.id === f.id}
                  onClick={() => setActive(f)}
                  className="relative rounded-full px-5 py-2 text-sm font-semibold"
                >
                  {active.id === f.id && (
                    <motion.span layoutId="format-pill" className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                  )}
                  <span className={`relative transition-colors ${active.id === f.id ? "text-white" : "text-ink/70"}`}>{f.id}</span>
                </button>
              ))}
            </div>
          </LayoutGroup>
        </Reveal>

        <div className="mt-10 flex min-h-[20rem] items-center justify-center sm:min-h-[22rem]">
          <motion.div
            layout
            transition={{ type: "spring", stiffness: 200, damping: 26 }}
            className={`relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-sky via-lilac to-butter shadow-card ${active.frame}`}
          >
            <div className="absolute inset-0 grid place-items-center">
              <span className="font-serif text-3xl italic text-ink/60">{active.id}</span>
            </div>
          </motion.div>
        </div>

        <div className="mt-6 h-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease }}
            >
              <p className="font-serif text-2xl">{active.name}</p>
              <p className="text-mute">{active.where}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
