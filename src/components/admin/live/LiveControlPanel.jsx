import {
  Play,
  Pause,
  Square,
  SkipForward,
  SkipBack,
  Radio,
} from "lucide-react";

import GlassCard from "../common/GlassCard";
import PrimaryButton from "../common/PrimaryButton";

import useRadio from "../../../hooks/useRadio";

export default function LiveControlPanel() {
  const {
    loading,
    status,
    startBroadcast,
    stopBroadcast,
    pauseBroadcast,
    resumeBroadcast,
    nextSong,
    previousSong,
  } = useRadio();

  if (loading) {
    return (
      <GlassCard>
        <p className="text-zinc-400">
          Loading radio status...
        </p>
      </GlassCard>
    );
  }

  return (
    <GlassCard>
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">
            Live Broadcast
          </h2>

          <p className="mt-2 text-zinc-400">
            Control your radio station
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-full bg-green-500/10 px-4 py-2">
          <Radio
            size={18}
            className="text-green-400"
          />

          <span className="text-green-300">
            {status?.state || "OFFLINE"}
          </span>
        </div>
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-3 xl:grid-cols-6">

        <PrimaryButton
          onClick={async () => {
            console.log("▶ Start button clicked");

            try {
              const response = await startBroadcast();

              console.log("✅ Response:", response);

              alert("Broadcast Started");
            } catch (err) {
              console.error("❌ Error:", err);

              alert(err.message);
            }
          }}
        >
          <Play size={18} />
          <span className="ml-2">Start</span>
        </PrimaryButton>

        <PrimaryButton
          onClick={async () => {
            try {
              await pauseBroadcast();
            } catch (err) {
              console.error(err);
            }
          }}
        >
          <Pause size={18} />
          <span className="ml-2">Pause</span>
        </PrimaryButton>

        <PrimaryButton
          onClick={async () => {
            try {
              await resumeBroadcast();
            } catch (err) {
              console.error(err);
            }
          }}
        >
          <Play size={18} />
          <span className="ml-2">Resume</span>
        </PrimaryButton>

        <PrimaryButton
          onClick={async () => {
            try {
              await stopBroadcast();
            } catch (err) {
              console.error(err);
            }
          }}
        >
          <Square size={18} />
          <span className="ml-2">Stop</span>
        </PrimaryButton>

        <PrimaryButton
          onClick={async () => {
            try {
              await previousSong();
            } catch (err) {
              console.error(err);
            }
          }}
        >
          <SkipBack size={18} />
          <span className="ml-2">Previous</span>
        </PrimaryButton>

        <PrimaryButton
          onClick={async () => {
            try {
              await nextSong();
            } catch (err) {
              console.error(err);
            }
          }}
        >
          <SkipForward size={18} />
          <span className="ml-2">Next</span>
        </PrimaryButton>

      </div>
    </GlassCard>
  );
}