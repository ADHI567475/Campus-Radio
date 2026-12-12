import AnimatedBackground from "./components/background/AnimatedBackground";
import Navbar from "./components/layout/Navbar";
import Hero from "./components/hero/Hero";
import LiveNow from "./components/live/LiveNow";
import ThoughtsSection from "./components/thoughts/ThoughtsSection";
import PollSection from "./components/polls/PollSection";
import EventsSection from "./components/events/EventsSection";
import Footer from "./components/layout/Footer";
//import Schedule from "./components/live/Schedule";
import LiveTalkBanner from "./components/live/LiveTalkBanner";
//import CampusFeed from "./components/home/CampusFeed";

export default function App() {
  return (
    <>
      {<AnimatedBackground />}
      { <Navbar /> } 
      <LiveTalkBanner />
      <Hero />
      <LiveNow />
      <ThoughtsSection />
      <PollSection />
      <EventsSection />
      {/* <Schedule /> */}
      <Footer />
      {/* { <CampusFeed />} */}
      
    </>
  );
}