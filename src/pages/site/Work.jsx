import { useEffect, useState } from "react";
import api, { getErrorMessage } from "../../lib/api.js";
import VideoCard from "../../components/site/VideoCard.jsx";
import VideoPlayerModal from "../../components/ui/VideoPlayerModal.jsx";
import EmptyState from "../../components/ui/EmptyState.jsx";
import Blobs from "../../components/motion/Blobs.jsx";
import Reveal from "../../components/motion/Reveal.jsx";
import SplitWords from "../../components/motion/SplitWords.jsx";
import Button from "../../components/ui/Button.jsx";
import useTitle from "../../hooks/useTitle.js";
import { container } from "../../lib/status.js";

export default function Work() {
  useTitle("Work");
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [active, setActive] = useState(null);

  useEffect(() => {
    let on = true;
    setLoading(true);
    api
      .get("/videos", { params: { page, limit: 8 } })
      .then(({ data }) => {
        if (!on) return;
        setItems((prev) => (page === 1 ? data.data : [...prev, ...data.data]));
        setPages(data.pagination.pages);
        setError("");
      })
      .catch((e) => on && setError(getErrorMessage(e)))
      .finally(() => on && setLoading(false));
    return () => {
      on = false;
    };
  }, [page]);

  return (
    <>
      <section className="relative isolate overflow-hidden pb-12 pt-40 md:pt-48">
        <Blobs />
        <div className={`${container} relative text-center`}>
          <SplitWords as="h1" immediate delay={0.1} text="Our *work*" className="text-[clamp(3.25rem,9vw,7.5rem)]" />
          <Reveal delay={0.4}>
            <p className="mx-auto mt-6 max-w-md text-lg text-mute">A selection of recent edits. Press play to watch any of them full size.</p>
          </Reveal>
        </div>
      </section>

      <section className="pb-24 pt-6 md:pb-32">
        <div className={container}>
          {error && <EmptyState title="Couldn't load the work" text={error} />}
          {!error && !loading && items.length === 0 && <EmptyState title="New work is being cut" text="Check back soon to see our latest edits." />}

          <div className="grid gap-x-8 gap-y-14 md:grid-cols-2">
            {items.map((v, i) => (
              <Reveal key={v._id} delay={(i % 2) * 0.06}>
                <VideoCard video={v} onPlay={setActive} />
              </Reveal>
            ))}
            {loading &&
              [0, 1].map((i) => (
                <div key={`s${i}`} className="animate-pulse">
                  <div className="aspect-video rounded-[1.75rem] bg-line" />
                </div>
              ))}
          </div>

          {!loading && page < pages && (
            <div className="mt-16 flex justify-center">
              <Button variant="outline" size="lg" onClick={() => setPage((p) => p + 1)}>Load more</Button>
            </div>
          )}
        </div>
        <VideoPlayerModal video={active} onClose={() => setActive(null)} />
      </section>
    </>
  );
}
