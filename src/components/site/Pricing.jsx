import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";
import { PACKS, PRICING_GROUPS, PRICING_PLANS, VALIDITY_DAYS } from "../../config/pricing.js";
import SplitWords from "../motion/SplitWords.jsx";
import Reveal from "../motion/Reveal.jsx";
import { buttonClasses } from "../ui/Button.jsx";
import { container, ease } from "../../lib/status.js";

const usd = (n) => `$${n.toLocaleString("en-US")}`;

function PlanCard({ plan }) {
  const [pack, setPack] = useState(PACKS[0]);
  const reduce = useReducedMotion();
  const dark = !!plan.dark;

  const price = plan.prices[pack];
  const total = price * pack;
  const saving = (plan.prices[PACKS[0]] - price) * pack; // vs buying the smallest pack at its per-video price

  const muted = dark ? "text-white/60" : "text-mute";

  return (
    <div
      className={`relative flex h-full flex-col overflow-hidden rounded-[2rem] p-7 sm:p-8 ${
        dark ? "on-dark bg-ink text-white" : `border border-white shadow-card ${plan.tint}`
      }`}
    >
      {dark && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-24 size-72 rounded-full bg-chroma/45 blur-3xl"
          animate={reduce ? undefined : { x: [0, -30, 0], y: [0, 24, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />
      )}

      <div className="relative flex items-start justify-between gap-3">
        <h3 className="display text-3xl">{plan.name}</h3>
        {plan.badge && (
          <span className="shrink-0 rounded-full bg-white/12 px-3 py-1 text-xs font-semibold text-white ring-1 ring-white/20">
            {plan.badge}
          </span>
        )}
      </div>
      <p className={`relative mt-2 ${muted}`}>{plan.tagline}</p>

      {/* price */}
      <div className="relative mt-7 flex items-baseline gap-2">
        {plan.from && <span className={`text-sm font-medium ${muted}`}>From</span>}
        <span className="relative inline-flex overflow-hidden pb-1 font-serif text-6xl font-medium leading-none tracking-tight tabular-nums">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={price}
              initial={reduce ? false : { y: "70%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={reduce ? { opacity: 0 } : { y: "-70%", opacity: 0 }}
              transition={{ duration: 0.38, ease }}
              className="inline-block"
            >
              {usd(price)}
            </motion.span>
          </AnimatePresence>
        </span>
        <span className={`text-lg ${muted}`}>/video</span>
      </div>

      {/* total + validity */}
      <div className={`relative mt-4 rounded-2xl px-4 py-3 text-center ${dark ? "bg-white/10" : "bg-paper"}`}>
        <p className="text-[0.95rem]">
          Total <strong className="font-semibold tabular-nums">{usd(total)}</strong>
        </p>
        <p className={`text-sm ${muted}`}>Valid for {VALIDITY_DAYS} days</p>
      </div>

      <div className="relative mt-3 h-7">
        <AnimatePresence initial={false}>
          {saving > 0 && (
            <motion.span
              key={saving}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease }}
              className={`absolute left-0 inline-flex rounded-full px-3 py-1 text-sm font-semibold ${
                dark ? "bg-butter/15 text-butter" : "bg-ok/12 text-ok"
              }`}
            >
              Save {usd(saving)} compared to the {PACKS[0]}-pack
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* pack size */}
      <fieldset className="relative mt-5">
        <legend className={`mb-2 text-sm font-medium ${muted}`}>Videos in your pack</legend>
        <div className={`grid grid-cols-4 gap-1 rounded-full p-1.5 ${dark ? "bg-white/10" : "bg-paper"}`}>
          {PACKS.map((p) => {
            const active = p === pack;
            return (
              <button
                key={p}
                type="button"
                role="radio"
                aria-checked={active}
                aria-label={`${p} videos`}
                onClick={() => setPack(p)}
                className="relative rounded-full py-2 text-sm font-semibold"
              >
                {active && (
                  <motion.span
                    layoutId={`pack-${plan.id}`}
                    className={`absolute inset-0 rounded-full ${dark ? "bg-white" : "bg-ink"}`}
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <span className={`relative tabular-nums transition-colors ${active ? (dark ? "text-ink" : "text-white") : muted}`}>
                  {p}
                </span>
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* features */}
      <ul className="relative mt-7 flex-1 space-y-3">
        {plan.features.map((f) => (
          <li key={f} className="flex items-start gap-3 text-[0.95rem] leading-snug">
            <span className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full ${dark ? "bg-white/15" : "bg-chroma/10 text-chroma"}`}>
              <Check className="size-3" strokeWidth={3} />
            </span>
            <span className={dark ? "text-white/85" : "text-ink/80"}>{f.replace("{n}", pack)}</span>
          </li>
        ))}
      </ul>

      {plan.note && <p className={`relative mt-6 text-sm leading-relaxed ${muted}`}>{plan.note}</p>}

      <Link
        to={`/contact?plan=${plan.id}&pack=${pack}`}
        className={buttonClasses({ variant: dark ? "light" : "ink", size: "lg", className: "relative mt-6 w-full" })}
      >
        Get started
      </Link>
    </div>
  );
}

export default function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-24 py-20 md:py-28">
      <div className={container}>
        <div className="text-center">
          <SplitWords text="Pick a pack. | *Pay per video.*" className="mx-auto max-w-3xl text-[clamp(2.5rem,5.5vw,4.5rem)]" />
          <Reveal delay={0.1}>
            <p className="mx-auto mt-5 max-w-xl text-lg text-mute">
              The more videos in your pack, the less each one costs. All prices are in US dollars, and every pack is valid for {VALIDITY_DAYS} days.
            </p>
          </Reveal>
        </div>

        <div className="mx-auto mt-16 grid max-w-5xl gap-16">
          {PRICING_GROUPS.map((g) => (
            <div key={g.id}>
              <Reveal className="mb-6 px-1">
                <h3 className="font-serif text-2xl">{g.title}</h3>
                <p className="mt-1 text-mute">{g.text}</p>
              </Reveal>
              <div className="grid gap-6 md:grid-cols-2">
                {PRICING_PLANS.filter((p) => p.group === g.id).map((plan, i) => (
                  <Reveal key={plan.id} delay={i * 0.08} y={36} className="h-full">
                    <PlanCard plan={plan} />
                  </Reveal>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
