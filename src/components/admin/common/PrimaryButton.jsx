export default function PrimaryButton({
  children,
  className = "",
  ...props
}) {
  return (
    <button
      {...props}
      className={`
        rounded-xl
        bg-gradient-to-r
        from-violet-600
        to-cyan-500
        px-5
        py-3
        font-semibold
        text-white
        transition
        hover:scale-105
        hover:shadow-[0_0_20px_rgba(124,58,237,0.35)]
        ${className}
      `}
    >
      {children}
    </button>
  );
}