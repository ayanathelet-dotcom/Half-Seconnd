import { Outlet } from "react-router-dom";
import Navbar from "../components/site/Navbar.jsx";
import Footer from "../components/site/Footer.jsx";
import SmoothScroll from "../components/motion/SmoothScroll.jsx";

export default function SiteLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <SmoothScroll />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
