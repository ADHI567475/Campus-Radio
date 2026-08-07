export default function GlassCard({
  children,
  className = "",
}) {
  return (
    <div
      className={`
        rounded-3xl
        border border-white/10
        bg-white/5
        backdrop-blur-xl
        shadow-[0_10px_40px_rgba(0,0,0,0.25)]
        p-6
        transition-all
        duration-300
        hover:border-violet-500/30
        ${className}
      `}
    >
      {children}
    </div>
  );
}