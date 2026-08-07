import {
  Play,
  Pause,
  SkipForward,
  Megaphone,
} from "lucide-react";

import GlassCard from "../common/GlassCard";
import PrimaryButton from "../common/PrimaryButton";

export default function QuickActions() {
  return (
    <GlassCard>

      <h2 className="mb-6 text-2xl font-bold text-white">
        Quick Actions
      </h2>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">

        <PrimaryButton>
          <Play size={18} />
          <span className="ml-2">
            Start Broadcast
          </span>
        </PrimaryButton>

        <PrimaryButton>
          <Pause size={18} />
          <span className="ml-2">
            Pause
          </span>
        </PrimaryButton>

        <PrimaryButton>
          <SkipForward size={18} />
          <span className="ml-2">
            Next Song
          </span>
        </PrimaryButton>

        <PrimaryButton>
          <Megaphone size={18} />
          <span className="ml-2">
            Announcement
          </span>
        </PrimaryButton>

      </div>

    </GlassCard>
  );
}