import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";
import { ease } from "../../lib/status.js";

// Raw footage on the left side of the timeline gets trimmed into a tight final cut.
// flag = the phase in which a bad segment gets marked.
const SEGMENTS = [
  { id: 1, w: 15, keep: true },
  { id: 2, w: 9, keep: false, flag: 1, tag: "Dead air" },
  { id: 3, w: 21, keep: true },
  { id: 4, w: 8, keep: false, flag: 2, tag: "Shaky take" },
  { id: 5, w: 16, keep: true },
  { id: 6, w: 7, keep: false, flag: 3, tag: "Repeated take" },
  { id: 7, w: 18, keep: true },
];

// ms spent in each phase: 0 idle, 1-3 flagging, 4 trimming, 5 result
const DURATIONS = [1000, 1000, 1000, 1000, 1500, 3600];

export default function CutDemo() {
  const ref = useRef(null);
  const inView = useInView(ref, { margin: "-10% 0px" });
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState(reduce ? 5 : 0);
  const [cycle, setCycle] = useState(0);

  // only runs while the card is on screen
  useEffect(() => {
    if (reduce || !inView) return;
    const t = setTimeout(() => {
      if (phase === 5) {
        setPhase(0);
        setCycle((c) => c + 1);
      } else setPhase(phase + 1);
    }, DURATIONS[phase]);
    return () => clearTimeout(t);
  }, [phase, inView, reduce]);

  const trimmed = phase >= 4;

  return (
    <div
      ref={ref}
      className="mx-auto mt-16 w-full max-w-3xl rounded-[2rem] border border-white bg-white/80 p-6 text-left shadow-card backdrop-blur md:mt-20 md:p-9"
    >
      <div className="mb-5 flex items-end justify-between">
        <div>
          <p className="text-sm font-medium text-mute">Raw footage</p>
          <p className="font-serif text-2xl tabular-nums">45:12</p>
        </div>
        <motion.div className="text-right" animate={{ opacity: trimmed ? 1 : 0.25 }} transition={{ duration: 0.6 }}>
          <p className="text-sm font-medium text-mute">Final cut</p>
          <p className="font-serif text-2xl tabular-nums">0:30</p>
        </motion.div>
      </div>

      <div className="relative">
        <div className="flex h-20 overflow-hidden rounded-2xl md:h-24">
          {SEGMENTS.map((s) => {
            const flagged = !s.keep && phase >= s.flag;
            const gone = !s.keep && trimmed;
            return (
              <motion.div
                key={s.id}
                className="h-full rounded-xl"
                style={{ flexBasis: 0, minWidth: 0 }}
                initial={false}
                animate={{
                  flexGrow: gone ? 0 : s.w,
                  marginRight: gone ? 0 : 6,
                  opacity: gone ? 0 : 1,
                  backgroundColor: s.keep
                    ? "rgba(42,59,255,0.14)"
                    : flagged
                    ? "rgba(194,50,31,0.2)"
                    : "rgba(15,18,24,0.07)",
                }}
                transition={{ duration: 0.75, ease }}
              />
            );
          })}
        </div>

        {phase < 4 && !reduce && (
          <motion.div
            key={cycle}
            aria-hidden="true"
            className="absolute -bottom-2 -top-2 w-0.5 rounded bg-ink"
            initial={{ left: "0%" }}
            animate={{ left: "100%" }}
            transition={{ duration: 4, ease: "linear" }}
          />
        )}
      </div>

      <div className="mt-5 flex min-h-9 flex-wrap items-center gap-2">
        <AnimatePresence initial={false}>
          {phase < 5 &&
            SEGMENTS.filter((s) => !s.keep && phase >= s.flag).map((s) => (
              <motion.span
                key={s.id}
                initial={{ opacity: 0, scale: 0.85, y: 6 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, ease }}
                className="rounded-full bg-danger/10 px-3 py-1 text-sm font-medium text-danger"
              >
                {s.tag}
              </motion.span>
            ))}
          {phase === 5 && (
            <motion.span
              key="done"
              initial={{ opacity: 0, scale: 0.9, y: 6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease }}
              className="inline-flex items-center gap-2 rounded-full bg-chroma px-4 py-1.5 text-sm font-semibold text-white"
            >
              <Check className="size-4" /> Ready in 9:16, 1:1 and 16:9
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
