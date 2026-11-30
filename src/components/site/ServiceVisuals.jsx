import { motion } from "framer-motion";

// Three small looping animations, one per service card

export function Viewfinder() {
  const corner = "absolute size-6 border-ink/70";
  return (
    <div className="relative aspect-[4/3] w-full max-w-sm overflow-hidden rounded-2xl bg-gradient-to-br from-sky to-white">
      <span className={`${corner} left-4 top-4 rounded-tl-md border-l-2 border-t-2`} />
      <span className={`${corner} right-4 top-4 rounded-tr-md border-r-2 border-t-2`} />
      <span className={`${corner} bottom-4 left-4 rounded-bl-md border-b-2 border-l-2`} />
      <span className={`${corner} bottom-4 right-4 rounded-br-md border-b-2 border-r-2`} />
      <motion.div
        className="absolute left-1/2 top-1/2 -ml-8 -mt-8 size-16 rounded-md border-2 border-chroma"
        animate={{ x: [0, 46, -34, 0], y: [0, -22, 26, 0], scale: [1, 0.82, 1.12, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="absolute left-5 top-5 ml-5 mt-4 flex items-center gap-2 text-xs font-semibold">
        <motion.span className="size-2 rounded-full bg-danger" animate={{ opacity: [1, 0.15, 1] }} transition={{ duration: 1.4, repeat: Infinity }} />
        REC
      </div>
    </div>
  );
}

const tracks = [
  [["34%", "bg-chroma/75"], ["22%", "bg-chroma/35"], ["30%", "bg-chroma/55"]],
  [["20%", "bg-ink/70"], ["40%", "bg-ink/25"], ["26%", "bg-ink/45"]],
  [["52%", "bg-ink/15"], ["34%", "bg-chroma/25"]],
];

export function Timeline() {
  return (
    <div className="relative w-full max-w-sm rounded-2xl bg-white p-5 shadow-sm">
      <div className="space-y-2.5">
        {tracks.map((row, ti) => (
          <div key={ti} className="flex h-8 gap-1.5">
            {row.map(([w, c], ci) => (
              <motion.div
                key={ci}
                className={`origin-left rounded-lg ${c}`}
                style={{ width: w }}
                animate={{ scaleX: [1, 0.86, 1] }}
                transition={{ duration: 5 + ti, repeat: Infinity, ease: "easeInOut", delay: ci * 0.6 }}
              />
            ))}
          </div>
        ))}
      </div>
      <motion.div
        aria-hidden="true"
        className="absolute inset-y-3 w-0.5 rounded bg-ink"
        animate={{ left: ["5%", "95%"] }}
        transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
      />
    </div>
  );
}

const frames = [
  { label: "9:16", cls: "h-24 w-[3.4rem] sm:h-32 sm:w-[4.5rem]" },
  { label: "1:1", cls: "size-[4.5rem] sm:size-24" },
  { label: "16:9", cls: "h-[3.6rem] w-[6.4rem] sm:h-20 sm:w-36" },
];

export function Frames() {
  return (
    <div className="flex items-end justify-center gap-3 sm:gap-4">
      {frames.map((f, i) => (
        <motion.div
          key={f.label}
          className={`flex items-end rounded-xl border border-ink/20 p-2 text-xs font-semibold ${f.cls}`}
          animate={{ backgroundColor: ["#ffffff", "#dce4ff", "#ffffff"], y: [0, -8, 0] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut", delay: i * 1.2 }}
        >
          {f.label}
        </motion.div>
      ))}
    </div>
  );
}
