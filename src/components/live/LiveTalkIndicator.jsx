import { Mic } from "lucide-react";
import { useTalking } from "../../context/TalkContext";

export default function LiveTalkIndicator() {
  const { isTalking } = useTalking();

  if (!isTalking) {
    return null;
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <div className="flex items-center gap-2 rounded-full border border-red-500/20 bg-red-500 px-4 py-3 text-white shadow-xl">
        <Mic size={16} />

        <span className="font-medium">
          RJ Live
        </span>
      </div>
    </div>
  );
}