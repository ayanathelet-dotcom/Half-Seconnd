import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Play, Volume2 } from "lucide-react";
import { SITE } from "../../config/site.js";
import VideoPlayerModal from "../ui/VideoPlayerModal.jsx";
import { container } from "../../lib/status.js";

// The frame grows and rounds off as you scroll to it. Empty by default (SITE.reelUrl).
export default function Reel() {
  const ref = useRef(null);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.86, 1]);
  const radius = useTransform(scrollYProgress, [0, 1], [56, 30]);
  const has = !!SITE.reelUrl;
  if (!has && !SITE.showPlaceholders) return null;

  const reel = { _id: "reel", name: "Showreel", video: { url: SITE.reelUrl, thumbnailUrl: SITE.reelPoster } };

  return (
    <section ref={ref} className="py-16 md:py-24">
      <div className={container}>
        <motion.div
          style={{ scale, borderRadius: radius }}
          className="relative mx-auto aspect-video w-full max-w-6xl overflow-hidden bg-gradient-to-br from-sky via-lilac to-butter shadow-card"
        >
          {has ? (
            <>
              <video src={SITE.reelUrl} poster={SITE.reelPoster || undefined} autoPlay muted loop playsInline className="size-full object-cover" />
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-full bg-white/85 px-4 py-2 text-sm font-semibold backdrop-blur transition hover:bg-white"
              >
                <Volume2 className="size-4" /> Watch with sound
              </button>
            </>
          ) : (
            <div className="grid size-full place-items-center">
              <div className="text-center">
                <span className="mx-auto grid size-20 place-items-center rounded-full bg-white/80 shadow-sm backdrop-blur">
                  <Play className="ml-1 size-8 fill-ink text-ink" />
                </span>
                <p className="mt-4 font-serif text-2xl italic text-ink/70">Showreel coming soon</p>
              </div>
            </div>
          )}
        </motion.div>
      </div>
      {has && <VideoPlayerModal video={open ? reel : null} onClose={() => setOpen(false)} />}
    </section>
  );
}
