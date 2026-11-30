import { motion, useReducedMotion } from "framer-motion";
import { ease } from "../../lib/status.js";

// Fades, rises and un-blurs its content when it scrolls into view
export default function Reveal({ children, className = "", delay = 0, y = 26, as = "div", ...rest }) {
  const reduce = useReducedMotion();
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={reduce ? false : { opacity: 0, y, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.85, ease, delay }}
      {...rest}
    >
      {children}
    </Comp>
  );
}
