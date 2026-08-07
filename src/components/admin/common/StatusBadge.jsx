export default function StatusBadge({
  text,
  color = "green",
}) {
  const colors = {
    green: "bg-green-500/20 text-green-300",
    red: "bg-red-500/20 text-red-300",
    yellow: "bg-yellow-500/20 text-yellow-300",
    blue: "bg-cyan-500/20 text-cyan-300",
  };

  return (
    <span
      className={`rounded-full px-3 py-1 text-sm font-medium ${colors[color]}`}
    >
      {text}
    </span>
  );
}