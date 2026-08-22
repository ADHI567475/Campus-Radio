import { Outlet } from "react-router-dom";

import Navbar from "./Navbar";
import AnimatedBackground from "../background/AnimatedBackground";
import ScrollToTopButton from "../ui/ScrollToTopButton";
import LiveTalkIndicator from "../live/LiveTalkIndicator";

export default function AppLayout() {
  return (
    <div className="min-h-screen bg-[#080B14]">
      <AnimatedBackground />

      <div className="relative z-10">
        <Navbar />

          <main className="relative z-10">
            <Outlet />
          </main>

          <LiveTalkIndicator />

        <ScrollToTopButton />
      </div>
    </div>
  );
}