import GlassCard from "../common/GlassCard";

const activities = [
  {
    id: 1,
    text: "Broadcast started",
    time: "2 min ago",
  },
  {
    id: 2,
    text: "New song uploaded",
    time: "8 min ago",
  },
  {
    id: 3,
    text: "Campus article approved",
    time: "15 min ago",
  },
  {
    id: 4,
    text: "Playlist updated",
    time: "22 min ago",
  },
];

export default function RecentActivity() {
  return (
    <GlassCard>

      <h2 className="mb-6 text-2xl font-bold text-white">
        Recent Activity
      </h2>

      <div className="space-y-4">

        {activities.map((item) => (

          <div
            key={item.id}
            className="flex items-center justify-between rounded-xl border border-white/5 bg-white/5 p-4"
          >

            <span className="text-zinc-300">
              {item.text}
            </span>

            <span className="text-sm text-zinc-500">
              {item.time}
            </span>

          </div>

        ))}

      </div>

    </GlassCard>
  );
}