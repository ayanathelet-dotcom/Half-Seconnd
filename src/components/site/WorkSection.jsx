import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Play } from "lucide-react";
import api from "../../lib/api.js";
import Reveal from "../motion/Reveal.jsx";
import SplitWords from "../motion/SplitWords.jsx";
import VideoCard from "./VideoCard.jsx";
import VideoPlayerModal from "../ui/VideoPlayerModal.jsx";
import { buttonClasses } from "../ui/Button.jsx";
import { container } from "../../lib/status.js";

export default function WorkSection() {
  const [videos, setVideos] = useState(null);
  const [active, setActive] = useState(null);

  useEffect(() => {
    let on = true;
    api
      .get("/videos", { params: { limit: 5 } })
      .then((r) => on && setVideos(r.data.data))
      .catch(() => on && setVideos([]));
    return () => {
      on = false;
    };
  }, []);

  return (
    <section id="work" className="scroll-mt-24 py-20 md:py-28">
      <div className={container}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SplitWords text="Selected *work*" className="text-[clamp(2.5rem,5.5vw,4.5rem)]" />
          <Reveal>
            <Link to="/work" className={buttonClasses({ variant: "outline" })}>View all work</Link>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2">
          {videos === null &&
            [0, 1].map((i) => (
              <div key={i} className={`animate-pulse ${i === 0 ? "md:col-span-2" : ""}`}>
                <div className="aspect-video rounded-[1.75rem] bg-line" />
              </div>
            ))}

          {videos?.map((v, i) => (
            <Reveal key={v._id} className={i === 0 ? "md:col-span-2" : ""}>
              <VideoCard video={v} featured={i === 0} onPlay={setActive} />
            </Reveal>
          ))}

          {videos?.length === 0 &&
            [0, 1].map((i) => (
              <div key={i} className="aspect-video">
                <div className="grid size-full place-items-center rounded-[1.75rem] border border-dashed border-line bg-white/50">
                  <div className="text-center text-mute">
                    <Play className="mx-auto size-7" />
                    <p className="mt-2 font-serif text-xl italic">New work is being cut</p>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>
      <VideoPlayerModal video={active} onClose={() => setActive(null)} />
    </section>
  );
}
