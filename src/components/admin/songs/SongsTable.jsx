import GlassCard from "../common/GlassCard";
import SongRow from "./SongRow";
import useSongs from "../../../hooks/useSongs";

export default function SongsTable() {

  const {
    songs,
    loading,
  } = useSongs();

  if (loading) {
    return (
      <GlassCard>
        <div className="py-20 text-center text-zinc-400">
          Loading songs...
        </div>
      </GlassCard>
    );
  }

  if (!songs.length) {
    return (
      <GlassCard>
        <div className="py-20 text-center">

          <h2 className="text-2xl font-bold text-white">
            No Songs Found
          </h2>

          <p className="mt-3 text-zinc-400">
            Upload your first song.
          </p>

        </div>
      </GlassCard>
    );
  }

  return (

    <GlassCard>

      <table className="w-full">

        <thead>

          <tr className="border-b border-white/10 text-left text-zinc-400">

            <th className="pb-4">
              Song
            </th>

            <th>
              Duration
            </th>

            <th>
              Plays
            </th>

            <th>
              Status
            </th>

            <th>
              Actions
            </th>

          </tr>

        </thead>

        <tbody>

          {songs.map((song) => (

            <SongRow
              key={song.id}
              song={song}
            />

          ))}

        </tbody>

      </table>

    </GlassCard>

  );

}