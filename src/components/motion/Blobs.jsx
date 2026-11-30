import { motion, useReducedMotion } from "framer-motion";

// Slowly drifting colour washes behind a section
const blobs = [
  { color: "#cfd9ff", size: "h-[34rem] w-[34rem]", pos: "-left-48 -top-48", move: { x: [0, 70, 0], y: [0, 50, 0] } },
  { color: "#fff0bd", size: "h-[30rem] w-[30rem]", pos: "-right-40 top-0", move: { x: [0, -60, 0], y: [0, 70, 0] } },
  { color: "#e6dcff", size: "h-[32rem] w-[32rem]", pos: "left-[30%] top-[45%]", move: { x: [0, 50, 0], y: [0, -50, 0] } },
];

export default function Blobs({ className = "" }) {
  const reduce = useReducedMotion();
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {blobs.map((b, i) => (
        <motion.div
          key={i}
          className={`absolute rounded-full opacity-70 blur-3xl ${b.size} ${b.pos}`}
          style={{ background: b.color }}
          animate={reduce ? undefined : b.move}
          transition={{ duration: 18 + i * 5, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}
