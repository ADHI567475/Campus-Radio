import { CalendarDays } from "lucide-react";

export default function DashboardHeader() {
  const today = new Date();

  return (
    <div className="mb-8 flex items-center justify-between">

      <div>
        <h1 className="text-4xl font-bold text-white">
          Dashboard
        </h1>

        <p className="mt-2 text-zinc-400">
          Welcome back to Campus Radio Admin
        </p>
      </div>

      <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3">

        <CalendarDays size={18} />

        <span className="text-zinc-300">
          {today.toLocaleDateString()}
        </span>

      </div>

    </div>
  );
}