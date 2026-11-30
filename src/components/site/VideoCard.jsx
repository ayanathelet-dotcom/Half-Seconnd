import { Play } from "lucide-react";
import Thumb from "../ui/Thumb.jsx";

export default function VideoCard({ video, onPlay, featured = false }) {
  return (
    <button
      type="button"
      onClick={() => onPlay(video)}
      className={`group block text-left ${featured ? "md:col-span-2" : ""}`}
      aria-label={`Play ${video.name}`}
    >
      <div className="relative overflow-hidden rounded-[1.75rem] bg-white shadow-card">
        <Thumb video={video} className={`${featured ? "aspect-[16/8]" : "aspect-video"} transition-transform duration-700 ease-out group-hover:scale-[1.04]`} />
        <span className="absolute inset-0 grid place-items-center bg-gradient-to-t from-ink/25 via-transparent to-transparent">
          <span className="grid size-16 place-items-center rounded-full bg-white/90 text-ink shadow-lg backdrop-blur transition duration-300 group-hover:scale-110">
            <Play className="ml-0.5 size-6 fill-current" />
          </span>
        </span>
      </div>
      <h3 className={`display mt-5 px-1 ${featured ? "text-4xl" : "text-3xl"}`}>{video.name}</h3>
      {video.description && <p className="mt-1.5 line-clamp-2 max-w-xl px-1 text-mute">{video.description}</p>}
    </button>
  );
}
