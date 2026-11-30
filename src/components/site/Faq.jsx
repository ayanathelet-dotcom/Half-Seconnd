import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import SplitWords from "../motion/SplitWords.jsx";
import Reveal from "../motion/Reveal.jsx";
import { container, ease } from "../../lib/status.js";

const faqs = [
  { q: "Do you shoot as well as edit?", a: "Both. We can film on location or in our studio and edit the footage, or you can send us footage you already have and we will edit it." },
  { q: "What formats do I receive?", a: "Every edit can be delivered as vertical 9:16, square 1:1 and widescreen 16:9, so it is ready for Reels, feeds and YouTube from a single project." },
  { q: "How do revisions work?", a: "We share a first cut for your notes, then refine it with you. Tell us what to change and we turn it around until it is right." },
  { q: "How do I send you footage?", a: "Share a link from Google Drive, Dropbox or any cloud service. If you are not sure how, we will guide you through it." },
  { q: "How much does a project cost?", a: "It depends on the length, the amount of footage and whether we shoot. Book a call and we will give you a clear quote." },
];

export default function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="scroll-mt-24 py-20 md:py-28">
      <div className={`${container} max-w-3xl`}>
        <SplitWords text="Good *questions.*" className="text-center text-[clamp(2.5rem,5.5vw,4.5rem)]" />
        <div className="mt-12 divide-y divide-line border-y border-line">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} delay={i * 0.04}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left"
                  >
                    <span className="font-serif text-xl md:text-2xl">{f.q}</span>
                    <motion.span animate={{ rotate: isOpen ? 45 : 0 }} transition={{ duration: 0.3, ease }} className="grid size-9 shrink-0 place-items-center rounded-full border border-line">
                      <Plus className="size-4" />
                    </motion.span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-xl pb-6 text-lg leading-relaxed text-mute">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
