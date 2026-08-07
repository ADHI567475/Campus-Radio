import { Plus } from "lucide-react";
import PrimaryButton from "../common/PrimaryButton";

export default function SongsHeader({ onUpload }) {
  return (
    <div className="flex items-center justify-between">

      <div>
        <h1 className="text-4xl font-bold text-white">
          Songs
        </h1>

        <p className="mt-2 text-zinc-400">
          Manage your music library
        </p>
      </div>

      <PrimaryButton onClick={onUpload}>
        <Plus size={18} />
        <span className="ml-2">
          Upload Song
        </span>
      </PrimaryButton>

    </div>
  );
}