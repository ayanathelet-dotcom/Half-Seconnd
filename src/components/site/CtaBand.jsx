import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import SplitWords from "../motion/SplitWords.jsx";
import Reveal from "../motion/Reveal.jsx";
import Magnetic from "../motion/Magnetic.jsx";
import { buttonClasses } from "../ui/Button.jsx";
import { container } from "../../lib/status.js";

export default function CtaBand() {
  const reduce = useReducedMotion();
  return (
    <section className="py-12 md:py-20">
      <div className={container}>
        <div className="on-dark relative isolate overflow-hidden rounded-[2.5rem] bg-ink px-6 py-20 text-center text-white md:py-28">
          <motion.div
            aria-hidden="true"
            className="absolute -left-24 -top-32 -z-10 size-[28rem] rounded-full bg-chroma/50 blur-3xl"
            animate={reduce ? undefined : { x: [0, 60, 0], y: [0, 40, 0] }}
            transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            aria-hidden="true"
            className="absolute -bottom-40 -right-24 -z-10 size-[26rem] rounded-full bg-butter/25 blur-3xl"
            animate={reduce ? undefined : { x: [0, -50, 0], y: [0, -40, 0] }}
            transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          />
          <SplitWords text="Ready to make the first *half second* count?" className="mx-auto max-w-3xl text-[clamp(2.25rem,5.5vw,4.5rem)]" />
          <Reveal delay={0.15} className="mt-10">
            <Magnetic>
              <Link to="/contact" className={buttonClasses({ variant: "light", size: "lg" })}>Book a call</Link>
            </Magnetic>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
