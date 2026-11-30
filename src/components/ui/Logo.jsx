import { SITE } from "../../config/site.js";

// Shows your logo image if SITE.logoSrc is set, otherwise a clean text wordmark
export default function Logo({ className = "" }) {
  if (SITE.logoSrc) {
    return <img src={SITE.logoSrc} alt={SITE.name} className={`h-7 w-auto ${className}`} />;
  }
  return <span className={`font-serif text-[1.45rem] font-semibold tracking-tight ${className}`}>{SITE.name}</span>;
}
