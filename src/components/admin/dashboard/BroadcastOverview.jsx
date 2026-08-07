import GlassCard from "../common/GlassCard";
import StatusBadge from "../common/StatusBadge";

export default function BroadcastOverview({
  status = "OFFLINE",
  currentShow = "Campus Playlist",
  currentRJ = "--",
  listeners = 0,
}) {
  return (
    <GlassCard>

      <div className="flex items-center justify-between">

        <div>

          <h2 className="text-2xl font-bold text-white">
            Broadcast Status
          </h2>

          <p className="mt-2 text-zinc-400">
            Current live broadcast information
          </p>

        </div>

        <StatusBadge
          text={status}
          color={status === "LIVE" ? "green" : "red"}
        />

      </div>

      <div className="mt-10 grid gap-8 md:grid-cols-3">

        <div>

          <p className="text-sm text-zinc-500">
            Current Show
          </p>

          <h3 className="mt-2 text-xl font-semibold text-white">
            {currentShow}
          </h3>

        </div>

        <div>

          <p className="text-sm text-zinc-500">
            Current RJ
          </p>

          <h3 className="mt-2 text-xl font-semibold text-white">
            {currentRJ}
          </h3>

        </div>

        <div>

          <p className="text-sm text-zinc-500">
            Live Listeners
          </p>

          <h3 className="mt-2 text-xl font-semibold text-white">
            {listeners}
          </h3>

        </div>

      </div>

    </GlassCard>
  );
}