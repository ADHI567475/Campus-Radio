import { useRef, useState } from "react";
import {
  X,
  Upload,
  Image as ImageIcon,
  Music4,
} from "lucide-react";

import GlassCard from "../common/GlassCard";
import PrimaryButton from "../common/PrimaryButton";

export default function UploadSongModal({
  open,
  onClose,
  onUpload,
}) {
  const audioRef = useRef(null);
  const imageRef = useRef(null);

  const [form, setForm] = useState({
    title: "",
    artist: "",
    album: "",
    genre: "",
    status: "ACTIVE",
  });

  const [cover, setCover] = useState(null);
  const [audio, setAudio] = useState(null);

  if (!open) return null;

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = () => {
    onUpload({
      ...form,
      cover,
      audio,
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur">

      <GlassCard className="w-full max-w-3xl">

        {/* Header */}
        <div className="mb-8 flex items-center justify-between">

          <div>

            <h2 className="text-3xl font-bold text-white">
              Upload Song
            </h2>

            <p className="mt-2 text-zinc-400">
              Add a new song to your library.
            </p>

          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-2 hover:bg-white/10"
          >
            <X />
          </button>

        </div>

        {/* Form */}
        <div className="grid gap-5 md:grid-cols-2">

          <input
            name="title"
            placeholder="Song Title"
            onChange={handleChange}
            className="rounded-xl border border-white/10 bg-white/5 p-3 text-white"
          />

          <input
            name="artist"
            placeholder="Artist"
            onChange={handleChange}
            className="rounded-xl border border-white/10 bg-white/5 p-3 text-white"
          />

          <input
            name="album"
            placeholder="Album"
            onChange={handleChange}
            className="rounded-xl border border-white/10 bg-white/5 p-3 text-white"
          />

          <input
            name="genre"
            placeholder="Genre"
            onChange={handleChange}
            className="rounded-xl border border-white/10 bg-white/5 p-3 text-white"
          />

        </div>

        {/* Cover Upload */}
        <div className="mt-8">

          <h3 className="mb-3 font-semibold text-white">
            Cover Image
          </h3>

          <button
            onClick={() => imageRef.current.click()}
            className="flex w-full items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-white/10 p-8 hover:border-violet-500"
          >
            <ImageIcon />

            {cover
              ? cover.name
              : "Choose Cover Image"}
          </button>

          <input
            ref={imageRef}
            type="file"
            hidden
            accept="image/*"
            onChange={(e) =>
              setCover(e.target.files[0])
            }
          />

        </div>

        {/* Audio Upload */}
        <div className="mt-8">

          <h3 className="mb-3 font-semibold text-white">
            Audio File
          </h3>

          <button
            onClick={() => audioRef.current.click()}
            className="flex w-full items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-white/10 p-8 hover:border-cyan-500"
          >
            <Music4 />

            {audio
              ? audio.name
              : "Choose Audio File"}
          </button>

          <input
            ref={audioRef}
            type="file"
            hidden
            accept=".mp3,.wav,.aac"
            onChange={(e) =>
              setAudio(e.target.files[0])
            }
          />

        </div>

        {/* Footer */}
        <div className="mt-10 flex justify-end gap-4">

          <button
            onClick={onClose}
            className="rounded-xl border border-white/10 px-6 py-3 text-white"
          >
            Cancel
          </button>

          <PrimaryButton onClick={handleSubmit}>
            <Upload size={18} />

            <span className="ml-2">
              Upload Song
            </span>
          </PrimaryButton>

        </div>

      </GlassCard>

    </div>
  );
}