import { Mic } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useTalking } from "../../context/TalkContext";

export default function LiveTalkBanner() {
  const { isTalking } = useTalking();

  return (
    <AnimatePresence>
      {isTalking && (
        <motion.div
          initial={{
            opacity: 0,
            y: -20,
            scale: 0.96,
          }}
          animate={{
            opacity: 1,
            y: 0,
            scale: 1,
          }}
          exit={{
            opacity: 0,
            y: -20,
            scale: 0.96,
          }}
          transition={{
            duration: 0.3,
            ease: "easeOut",
          }}
          className="fixed right-6 top-24 z-40"
        >
          <div className="flex items-center gap-3 rounded-2xl border border-red-400/20 bg-[#101424]/90 px-4 py-3 shadow-[0_10px_40px_rgba(0,0,0,0.35)] backdrop-blur-xl">
            
            {/* Mic icon */}
            <div className="relative flex h-9 w-9 items-center justify-center rounded-full bg-red-500/15">
              <Mic
                size={18}
                className="text-red-400"
              />

              <span className="absolute inset-0 rounded-full border border-red-400/30 animate-ping" />
            </div>

            {/* Text */}
            <div className="pr-2">
              <div className="flex items-center gap-2">
                <p className="text-sm font-semibold text-white">
                  RJ is Live
                </p>

                <span className="h-1.5 w-1.5 rounded-full bg-red-400" />
              </div>

              <p className="mt-0.5 text-xs text-zinc-400">
                Live campus talk is happening now
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}