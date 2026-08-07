import {
  Pencil,
  Trash2,
  PlayCircle,
} from "lucide-react";

import SongStatusBadge from "./SongStatusBadge";

export default function SongRow({ song }) {

  return (

    <tr className="border-b border-white/5 hover:bg-white/5 transition">

      <td className="py-4">

        <div className="flex items-center gap-4">

          <img
            src={song.cover}
            className="h-14 w-14 rounded-xl object-cover"
          />

          <div>

            <h3 className="font-semibold text-white">
              {song.title}
            </h3>

            <p className="text-sm text-zinc-400">
              {song.artist}
            </p>

          </div>

        </div>

      </td>

      <td>{song.duration}</td>

      <td>{song.plays}</td>

      <td>
        <SongStatusBadge
          status={song.status}
        />
      </td>

      <td>

        <div className="flex gap-3">

          <button>
            <PlayCircle size={18}/>
          </button>

          <button>
            <Pencil size={18}/>
          </button>

          <button>
            <Trash2 size={18}/>
          </button>

        </div>

      </td>

    </tr>

  );

}