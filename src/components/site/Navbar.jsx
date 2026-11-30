import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, X } from "lucide-react";
import Logo from "../ui/Logo.jsx";
import { buttonClasses } from "../ui/Button.jsx";
import { ease } from "../../lib/status.js";

const links = [
  { to: "/work", label: "Work" },
  { to: "/#services", label: "Services" },
  { to: "/#process", label: "Process" },
  { to: "/#pricing", label: "Pricing" },
  { to: "/#faq", label: "FAQ" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();
  const { pathname, hash } = useLocation();

  // slide away when scrolling down, come back when scrolling up
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 260);
  });
  useEffect(() => setOpen(false), [pathname, hash]);

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-4 z-50 flex justify-center px-4"
        animate={{ y: hidden && !open ? -96 : 0 }}
        transition={{ duration: 0.45, ease }}
      >
        <nav
          aria-label="Main"
          className="flex w-full max-w-4xl items-center justify-between rounded-full border border-line/80 bg-white/75 py-2 pl-6 pr-2 shadow-[0_10px_40px_-16px_rgba(15,18,24,0.18)] backdrop-blur-xl"
        >
          <Link to="/" aria-label="Home"><Logo /></Link>

          <div className="hidden items-center gap-8 md:flex">
            {links.map((l) => (
              <Link key={l.to} to={l.to} className="text-[0.92rem] font-medium text-ink/75 transition-colors hover:text-ink">
                {l.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-1">
            <div className="hidden sm:block">
              <Link to="/contact" className={buttonClasses({ variant: "ink", size: "sm" })}>Book a call</Link>
            </div>
            <button
              type="button"
              className="grid size-10 place-items-center rounded-full hover:bg-ink/6 md:hidden"
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col justify-center bg-paper/95 px-8 backdrop-blur-xl md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="flex flex-col gap-2">
              {[...links, { to: "/contact", label: "Book a call" }].map((l, i) => (
                <motion.div key={l.to} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease, delay: 0.05 + i * 0.06 }}>
                  <Link to={l.to} className="display block py-2 text-5xl">{l.label}</Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
