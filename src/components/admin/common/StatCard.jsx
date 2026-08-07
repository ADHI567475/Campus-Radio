import { motion } from "framer-motion";
import GlassCard from "./GlassCard";

export default function StatCard({
  title,
  value,
  icon: Icon,
  color = "text-cyan-400",
  trend,
  loading = false,
}) {
  return (
    <GlassCard className="relative overflow-hidden">

      {/* Glow */}
      <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-violet-500/10 blur-3xl" />

      {loading ? (
        <div className="animate-pulse">

          <div className="h-5 w-28 rounded bg-white/10" />

          <div className="mt-6 h-10 w-20 rounded bg-white/10" />

        </div>
      ) : (
        <>

          <div className="flex items-center justify-between">

            <div>

              <p className="text-sm text-zinc-400">
                {title}
              </p>

              <motion.h2
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-3 text-4xl font-black text-white"
              >
                {value}
              </motion.h2>

            </div>

            <div
              className={`rounded-2xl bg-white/5 p-4 ${color}`}
            >
              {Icon && <Icon size={28} />}
            </div>

          </div>

          {trend && (
            <p className="mt-6 text-sm text-green-400">
              {trend}
            </p>
          )}

        </>
      )}

    </GlassCard>
  );
}