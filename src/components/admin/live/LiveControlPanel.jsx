import {
  Play,
  Pause,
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
    actionLoading,
    status,
    error,
    startBroadcast,
    pauseBroadcast,
    resumeBroadcast,
    nextSong,
    previousSong,
  } = useRadio();

  if (loading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center text-zinc-400">
        Loading radio status...
      </div>
    );
  }

  return (
    <GlassCard>

      <div className="flex items-center justify-between">

        <div>
          <h1 className="text-3xl font-bold text-white">
            Live Broadcast
          </h1>

          <p className="mt-2 text-zinc-400">
            Control your radio station
          </p>
        </div>

        <div
          className={`flex items-center gap-2 rounded-full px-4 py-2 ${
            status?.isRunning
              ? "bg-green-500/10"
              : "bg-zinc-500/10"
          }`}
        >
          <Radio
            size={18}
            className={
              status?.isRunning
                ? "text-green-400"
                : "text-zinc-500"
            }
          />

          <span
            className={
              status?.isRunning
                ? "text-green-300"
                : "text-zinc-400"
            }
          >
            {status?.isRunning
              ? status?.paused
                ? "PAUSED"
                : "LIVE"
              : "OFFLINE"}
          </span>
        </div>

      </div>

      {error && (
        <div className="mt-6 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
          {error}
        </div>
      )}

      {status?.song && (
        <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-5">
          <p className="text-xs uppercase tracking-widest text-zinc-500">
            Current Song
          </p>

          <h2 className="mt-2 text-xl font-semibold text-white">
            {status.song.title}
          </h2>

          <p className="mt-1 text-zinc-400">
            {Array.isArray(status.song.artists)
              ? status.song.artists.join(", ")
              : "Unknown Artist"}
          </p>
        </div>
      )}

      <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-5">

        <PrimaryButton
          disabled={actionLoading}
          onClick={startBroadcast}
        >
          <Play size={18} />
          <span className="ml-2">
            Start
          </span>
        </PrimaryButton>

        <PrimaryButton
          disabled={
            actionLoading ||
            !status?.isRunning ||
            status?.paused
          }
          onClick={pauseBroadcast}
        >
          <Pause size={18} />
          <span className="ml-2">
            Pause
          </span>
        </PrimaryButton>

        <PrimaryButton
          disabled={
            actionLoading ||
            !status?.isRunning ||
            !status?.paused
          }
          onClick={resumeBroadcast}
        >
          <Play size={18} />
          <span className="ml-2">
            Resume
          </span>
        </PrimaryButton>

        <PrimaryButton
          disabled={
            actionLoading ||
            !status?.isRunning
          }
          onClick={previousSong}
        >
          <SkipBack size={18} />
          <span className="ml-2">
            Previous
          </span>
        </PrimaryButton>

        <PrimaryButton
          disabled={
            actionLoading ||
            !status?.isRunning
          }
          onClick={nextSong}
        >
          <SkipForward size={18} />
          <span className="ml-2">
            Next
          </span>
        </PrimaryButton>

      </div>

      <div className="mt-6 text-xs text-zinc-500">
        Stop is unavailable because the current
        backend does not expose a stop-radio API.
      </div>

    </GlassCard>
  );
}