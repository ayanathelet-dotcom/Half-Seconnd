// Endless horizontal scroll. Pauses on hover.
export default function Marquee({ children, seconds = 40, className = "" }) {
  return (
    <div
      className={`group flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)] ${className}`}
    >
      {[0, 1].map((i) => (
        <div
          key={i}
          aria-hidden={i === 1}
          className="marquee-track flex shrink-0 items-center gap-14 pr-14 group-hover:[animation-play-state:paused]"
          style={{ animationDuration: `${seconds}s` }}
        >
          {children}
        </div>
      ))}
    </div>
  );
}
