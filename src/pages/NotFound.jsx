import { Link } from "react-router-dom";
import Blobs from "../components/motion/Blobs.jsx";
import { buttonClasses } from "../components/ui/Button.jsx";
import useTitle from "../hooks/useTitle.js";

export default function NotFound() {
  useTitle("Page not found");
  return (
    <div className="relative isolate grid min-h-screen place-items-center overflow-hidden px-6 text-center">
      <Blobs />
      <div className="relative">
        <p className="display text-[clamp(6rem,24vw,15rem)] italic">404</p>
        <h1 className="display text-3xl">This page didn't make the final cut.</h1>
        <p className="mt-3 text-mute">The link may be broken, or the page may have moved.</p>
        <Link to="/" className={buttonClasses({ variant: "ink", size: "lg", className: "mt-8" })}>Back to the homepage</Link>
      </div>
    </div>
  );
}
