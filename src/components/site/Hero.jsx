import { Link } from "react-router-dom";
import Blobs from "../motion/Blobs.jsx";
import Reveal from "../motion/Reveal.jsx";
import SplitWords from "../motion/SplitWords.jsx";
import Magnetic from "../motion/Magnetic.jsx";
import CutDemo from "./CutDemo.jsx";
import { buttonClasses } from "../ui/Button.jsx";
import { container } from "../../lib/status.js";

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden pb-24 pt-36 md:pb-32 md:pt-44">
      <Blobs />
      <div className={`${container} relative text-center`}>
        <Reveal y={12} className="inline-flex items-center gap-2 rounded-full border border-line bg-white/70 px-4 py-1.5 text-sm font-medium backdrop-blur">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-chroma/60" />
            <span className="relative inline-flex size-2 rounded-full bg-chroma" />
          </span>
          Video shooting and editing studio
        </Reveal>

        <SplitWords
          as="h1"
          immediate
          delay={0.15}
          className="mx-auto mt-7 max-w-6xl text-[clamp(2.7rem,6vw,5.6rem)]"
          text="Half a second to hook them. | *We make it count.*"
        />

        <Reveal delay={0.7}>
          <p className="mx-auto mt-7 max-w-xl text-lg leading-relaxed text-mute">
            We film it, cut it and deliver it in every format you publish in, so your story lands before they scroll on.
          </p>
        </Reveal>

        <Reveal delay={0.85} className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Magnetic>
            <Link to="/contact" className={buttonClasses({ variant: "ink", size: "lg" })}>Book a call</Link>
          </Magnetic>
          <Link to="/work" className={buttonClasses({ variant: "outline", size: "lg" })}>See our work</Link>
        </Reveal>

        <Reveal delay={1} y={40}>
          <CutDemo />
        </Reveal>
      </div>
    </section>
  );
}
