import { Outlet } from "react-router-dom";

import Navbar from "./Navbar";
import AnimatedBackground from "../background/AnimatedBackground";
import ScrollToTopButton from "../ui/ScrollToTopButton";

import { AudioPlayerProvider } from "../../context/AudioPlayerContext";

export default function AppLayout() {
  return (
    <div className="min-h-screen bg-[#080B14]">
      <AnimatedBackground />

      <div className="relative z-10">
        <Navbar />

        <AudioPlayerProvider>
          <main className="relative z-10">
            <Outlet />
          </main>
        </AudioPlayerProvider>

        <ScrollToTopButton />
      </div>
    </div>
  );
}