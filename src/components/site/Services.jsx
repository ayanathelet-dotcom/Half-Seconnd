import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import SplitWords from "../motion/SplitWords.jsx";
import { Viewfinder, Timeline, Frames } from "./ServiceVisuals.jsx";
import { container } from "../../lib/status.js";

const services = [
  {
    title: "Shooting",
    text: "On-location and studio shoots with a crew that handles direction, lighting and sound, so you arrive at footage that is ready to cut.",
    points: ["Brand films and interviews", "Product and event coverage", "Short-form content days"],
    tone: "bg-sky",
    Visual: Viewfinder,
  },
  {
    title: "Editing",
    text: "Story, pacing, sound and colour. We turn hours of footage into a tight cut that holds attention from the first frame.",
    points: ["Story structure and pacing", "Sound design and mix", "Colour grading and graphics"],
    tone: "bg-butter",
    Visual: Timeline,
  },
  {
    title: "Short-form and ads",
    text: "Vertical, square and widescreen versions of every edit, built for Reels, Shorts, feeds and campaigns.",
    points: ["Reels, Shorts and TikTok", "Paid social and promos", "Every aspect ratio from one edit"],
    tone: "bg-lilac",
    Visual: Frames,
  },
];

function Card({ s, i, n, progress }) {
  // earlier cards shrink slightly as the next ones stack on top
  const scale = useTransform(progress, [i / n, 1], [1, 1 - 0.045 * (n - 1 - i)]);
  return (
    <div className="sticky mb-8 last:mb-0" style={{ top: `calc(6.5rem + ${i * 1.1}rem)` }}>
      <motion.div
        style={{ scale, transformOrigin: "top center" }}
        className={`grid grid-cols-[minmax(0,1fr)] items-center gap-8 rounded-[2rem] p-6 sm:p-7 md:grid-cols-2 md:gap-12 md:p-12 ${s.tone}`}
      >
        <div>
          <h3 className="display text-4xl md:text-5xl">{s.title}</h3>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-ink/70">{s.text}</p>
          <ul className="mt-6 space-y-2.5">
            {s.points.map((p) => (
              <li key={p} className="flex items-center gap-3 font-medium">
                <span className="size-1.5 rounded-full bg-ink" /> {p}
              </li>
            ))}
          </ul>
        </div>
        <div className="grid min-h-[15rem] place-items-center rounded-3xl bg-white/60 p-6 backdrop-blur md:min-h-[19rem]">
          <s.Visual />
        </div>
      </motion.div>
    </div>
  );
}

export default function Services() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <section id="services" className="scroll-mt-24 py-20 md:py-28">
      <div className={container}>
        <SplitWords text="From first frame to *final cut.*" className="max-w-3xl text-[clamp(2.5rem,5.5vw,4.5rem)]" />
        <div ref={ref} className="mt-14">
          {services.map((s, i) => (
            <Card key={s.title} s={s} i={i} n={services.length} progress={scrollYProgress} />
          ))}
        </div>
      </div>
    </section>
  );
}
