import { Bell, Search, Radio, UserCircle } from "lucide-react";

export default function AdminTopbar() {
  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-white/10 bg-[#0D1322]/80 px-8 backdrop-blur-xl">

      {/* Left */}
      <div>
        <h1 className="text-2xl font-bold text-white">
          Admin Dashboard
        </h1>

        <p className="mt-1 text-sm text-zinc-400">
          Manage your Campus Radio platform
        </p>
      </div>

      {/* Right */}
      <div className="flex items-center gap-5">

        {/* Search */}
        <div className="relative hidden lg:block">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500"
          />

          <input
            placeholder="Search..."
            className="w-72 rounded-full border border-white/10 bg-white/5 py-3 pl-11 pr-4 text-sm text-white outline-none transition focus:border-violet-500"
          />
        </div>

        {/* Live Status */}
        <div className="flex items-center gap-2 rounded-full bg-green-500/10 px-4 py-2">

          <Radio
            size={18}
            className="text-green-400"
          />

          <span className="text-sm font-medium text-green-300">
            Offline
          </span>

        </div>

        {/* Notifications */}
        <button className="rounded-full border border-white/10 bg-white/5 p-3 transition hover:bg-white/10">
          <Bell size={18} />
        </button>

        {/* Profile */}
        <button className="rounded-full border border-white/10 bg-white/5 p-2 transition hover:bg-white/10">
          <UserCircle
            size={34}
            className="text-cyan-300"
          />
        </button>

      </div>

    </header>
  );
}