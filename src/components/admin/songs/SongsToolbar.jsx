import { Search } from "lucide-react";

export default function SongsToolbar() {
  return (
    <div className="flex flex-col gap-4 md:flex-row">

      <div className="relative flex-1">

        <Search
          className="absolute left-4 top-3 text-zinc-500"
          size={18}
        />

        <input
          placeholder="Search songs..."
          className="w-full rounded-xl border border-white/10 bg-white/5 py-3 pl-12 pr-4 text-white outline-none"
        />

      </div>

      <select className="rounded-xl border border-white/10 bg-white/5 px-4 text-white">
        <option>All Genres</option>
      </select>

      <select className="rounded-xl border border-white/10 bg-white/5 px-4 text-white">
        <option>All Status</option>
      </select>

    </div>
  );
}