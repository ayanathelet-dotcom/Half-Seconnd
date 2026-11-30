import { useRef } from "react";
import { motion, useScroll } from "framer-motion";
import SplitWords from "../motion/SplitWords.jsx";
import Reveal from "../motion/Reveal.jsx";
import { container } from "../../lib/status.js";

const steps = [
  { title: "Brief", text: "You tell us the goal, the audience and where the video will live. We shape a plan and a shot list." },
  { title: "Shoot", text: "We film on location or in the studio, or you send us the footage you already have." },
  { title: "Edit", text: "We build the story, pacing, sound and colour, then share a first cut for your notes." },
  { title: "Deliver", text: "After revisions, you receive final files in every format you need, ready to publish." },
];

export default function Process() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 65%", "end 60%"] });

  return (
    <section id="process" className="scroll-mt-24 py-20 md:py-28">
      <div className={`${container} grid gap-12 md:grid-cols-[1fr_1.3fr] md:gap-20`}>
        <div className="md:sticky md:top-32 md:self-start">
          <SplitWords text="How a project *runs.*" className="text-[clamp(2.5rem,5.5vw,4.5rem)]" />
          <Reveal delay={0.1}>
            <p className="mt-5 max-w-sm text-lg text-mute">Four clear steps, with you in the loop at every one.</p>
          </Reveal>
        </div>

        <div ref={ref} className="relative pl-10">
          <div aria-hidden="true" className="absolute bottom-2 left-[7px] top-2 w-px bg-line" />
          <motion.div aria-hidden="true" className="absolute bottom-2 left-[7px] top-2 w-px origin-top bg-chroma" style={{ scaleY: scrollYProgress }} />
          <ol className="space-y-14">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.title} className="relative">
                <span className="absolute -left-10 top-2 size-4 rounded-full border-2 border-chroma bg-paper" />
                <p className="text-sm font-semibold tabular-nums text-chroma">Step {i + 1}</p>
                <h3 className="display mt-1 text-3xl md:text-4xl">{s.title}</h3>
                <p className="mt-2 max-w-md text-lg leading-relaxed text-mute">{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
