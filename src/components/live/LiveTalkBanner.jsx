import { Mic } from "lucide-react";
import { useTalking } from "../../context/TalkContext";

export default function LiveTalkBanner() {
  const { isTalking } = useTalking();

  if (!isTalking) {
    return null;
  }

  return (
    <div className="mb-6 rounded-2xl border border-red-500/20 bg-red-500/10 p-4">
      <div className="flex items-center gap-3">
        <div className="rounded-full bg-red-500/20 p-2">
          <Mic
            size={20}
            className="text-red-400"
          />
        </div>

        <div>
          <h3 className="font-semibold text-red-300">
            RJ is Live Now
          </h3>

          <p className="text-sm text-red-200/70">
            Music is paused. Live campus talk is in progress.
          </p>
        </div>
      </div>
    </div>
  );
}