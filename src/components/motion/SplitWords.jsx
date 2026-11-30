import { motion, useReducedMotion } from "framer-motion";
import { ease } from "../../lib/status.js";

// Headline that reveals word by word. Wrap words in *asterisks* to set them in italic.
// Use " | " for a line break that only applies on wider screens.
// <SplitWords text="Half a second to hook them. | *We make it count.*" />
export default function SplitWords({
  text,
  as: Tag = "h2",
  className = "",
  delay = 0,
  stagger = 0.055,
  immediate = false, // true = play on page load instead of on scroll
}) {
  const reduce = useReducedMotion();
  const tokens = [];
  let italic = false;
  text.split(/(\*)/).forEach((part) => {
    if (part === "*") italic = !italic;
    else part.split(" ").filter(Boolean).forEach((w) => tokens.push(w === "|" ? { br: true } : { w, italic }));
  });

  const trigger = immediate
    ? { animate: { y: 0, opacity: 1 } }
    : { whileInView: { y: 0, opacity: 1 }, viewport: { once: true, margin: "-8% 0px" } };

  return (
    <Tag className={`display ${className}`} aria-label={text.replace(/[*|]/g, "").replace(/\s+/g, " ").trim()}>
      {tokens.map((t, i) =>
        t.br ? (
          <br key={i} className="hidden md:block" />
        ) : (
        <span key={i} aria-hidden="true">
          <span className="inline-block overflow-hidden pb-[0.16em] align-bottom -mb-[0.16em]">
            <motion.span
              className={`inline-block ${t.italic ? "italic" : ""}`}
              initial={reduce ? false : { y: "108%", opacity: 0 }}
              transition={{ duration: 0.95, ease, delay: delay + i * stagger }}
              {...trigger}
            >
              {t.w}
            </motion.span>
          </span>{" "}
        </span>
        )
      )}
    </Tag>
  );
}
